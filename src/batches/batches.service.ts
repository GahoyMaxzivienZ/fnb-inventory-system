import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Batch } from './entities/batch.entity';
import { Product } from '../products/entities/product.entity';
import { CreateBatchDto } from './dto/create-batch.dto';
import { UpdateBatchDto } from './dto/update-batch.dto';
import { BatchesQueryDto } from './dto/batches-query.dto';
import { notFound, validationFailed } from '../common/errors';
import { paginated, toSkip } from '../common/utils/pagination';
import { addDaysString, isValidDateString, todayString } from '../common/utils/dates';

@Injectable()
export class BatchesService {
  constructor(
    @InjectRepository(Batch)
    private readonly batchesRepository: Repository<Batch>,
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
  ) {}

  async create(dto: CreateBatchDto, addedByUserId: number): Promise<Batch> {
    this.assertDates(dto.dateReceived, dto.expirationDate);
    if (!(await this.productsRepository.existsBy({ productId: dto.productId }))) {
      throw notFound('product', dto.productId);
    }
    const batch = this.batchesRepository.create({ ...dto, addedByUserId });
    return this.batchesRepository.save(batch);
  }

  // #24 list, #25 ?expiration=expired, #26 ?expiresWithinDays=7
  async findAll(query: BatchesQueryDto) {
    const { status, productId, expiration, expiresWithinDays, page, limit } = query;

    const qb = this.batchesRepository
      .createQueryBuilder('b')
      .orderBy('b.expirationDate', 'ASC')
      .addOrderBy('b.batchId', 'ASC');

    if (status) qb.andWhere('b.status = :status', { status });
    if (productId) qb.andWhere('b.productId = :productId', { productId });

    // Expired product detection: the expiration date is before today.
    if (expiration === 'expired') {
      qb.andWhere('b.expirationDate < :today', { today: todayString() });
    }
    // Near-expiration alerts: expires from today up to N days ahead.
    if (expiresWithinDays) {
      qb.andWhere('b.expirationDate >= :from AND b.expirationDate <= :to', {
        from: todayString(),
        to: addDaysString(expiresWithinDays),
      });
    }

    const [data, total] = await qb.skip(toSkip(page, limit)).take(limit).getManyAndCount();
    return paginated(data, total, page, limit);
  }

  async findOne(id: number): Promise<Batch> {
    const batch = await this.batchesRepository.findOne({ where: { batchId: id } });
    if (!batch) throw notFound('batch', id);
    return batch;
  }

  async update(id: number, dto: UpdateBatchDto): Promise<Batch> {
    const batch = await this.findOne(id);
    Object.assign(batch, dto);
    this.assertDates(batch.dateReceived, batch.expirationDate);
    return this.batchesRepository.save(batch);
  }

  async remove(id: number): Promise<void> {
    const batch = await this.findOne(id);
    await this.batchesRepository.remove(batch);
  }

  // Data Dictionary rule: ExpirationDate must not be earlier than DateReceived.
  private assertDates(dateReceived: string, expirationDate: string) {
    if (!isValidDateString(dateReceived)) {
      throw validationFailed('dateReceived must be a valid date (YYYY-MM-DD).');
    }
    if (!isValidDateString(expirationDate)) {
      throw validationFailed('expirationDate must be a valid date (YYYY-MM-DD).');
    }
    if (expirationDate < dateReceived) {
      throw validationFailed('expirationDate must not be earlier than dateReceived.');
    }
  }
}
