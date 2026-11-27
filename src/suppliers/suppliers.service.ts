import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Supplier } from './entities/supplier.entity';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { notFound } from '../common/errors';
import { paginated, toSkip } from '../common/utils/pagination';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(Supplier)
    private readonly suppliersRepository: Repository<Supplier>,
  ) {}

  create(dto: CreateSupplierDto): Promise<Supplier> {
    return this.suppliersRepository.save(this.suppliersRepository.create(dto));
  }

  async findAll(query: PaginationQueryDto) {
    const { page, limit } = query;
    const [data, total] = await this.suppliersRepository.findAndCount({
      order: { supplierId: 'ASC' },
      skip: toSkip(page, limit),
      take: limit,
    });
    return paginated(data, total, page, limit);
  }

  async findOne(id: number): Promise<Supplier> {
    const supplier = await this.suppliersRepository.findOne({ where: { supplierId: id } });
    if (!supplier) throw notFound('supplier', id);
    return supplier;
  }

  async update(id: number, dto: UpdateSupplierDto): Promise<Supplier> {
    const supplier = await this.findOne(id);
    Object.assign(supplier, dto);
    return this.suppliersRepository.save(supplier);
  }

  async remove(id: number): Promise<void> {
    const supplier = await this.findOne(id);
    await this.suppliersRepository.remove(supplier);
  }
}
