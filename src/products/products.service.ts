import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { Category } from '../categories/entities/category.entity';
import { Supplier } from '../suppliers/entities/supplier.entity';
import { Batch, BatchStatus } from '../batches/entities/batch.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsQueryDto } from './dto/products-query.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { notFound } from '../common/errors';
import { paginated, toSkip } from '../common/utils/pagination';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>,
    @InjectRepository(Batch)
    private readonly batchesRepository: Repository<Batch>,
  ) {}

  async create(dto: CreateProductDto): Promise<Product> {
    await this.assertReferences(dto.categoryId, dto.supplierId);
    return this.productsRepository.save(this.productsRepository.create(dto));
  }

  // #18 and #27: search / filter / low-stock, paginated.
  async findAll(query: ProductsQueryDto) {
    const { search, categoryId, supplierId, lowStock, page, limit } = query;

    const qb = this.productsRepository
      .createQueryBuilder('p')
      .orderBy('p.productId', 'ASC');
    if (search) qb.andWhere('p.productName LIKE :search', { search: `%${search}%` });
    if (categoryId) qb.andWhere('p.categoryId = :categoryId', { categoryId });
    if (supplierId) qb.andWhere('p.supplierId = :supplierId', { supplierId });

    if (!lowStock) {
      const [data, total] = await qb.skip(toSkip(page, limit)).take(limit).getManyAndCount();
      return paginated(data, total, page, limit);
    }

    // Low stock: total ACTIVE quantity (sum over batches) <= reorderLevel.
    // totalQuantity is computed here and is not stored in the database.
    const products = await qb.getMany();
    const totals = await this.activeTotals();
    const low = products
      .map((p) => ({ ...p, totalQuantity: totals.get(p.productId) ?? 0 }))
      .filter((p) => p.totalQuantity <= p.reorderLevel);

    const start = toSkip(page, limit);
    return paginated(low.slice(start, start + limit), low.length, page, limit);
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productsRepository.findOne({ where: { productId: id } });
    if (!product) throw notFound('product', id);
    return product;
  }

  // #23 Batches of one product, earliest expiration first.
  async findBatches(id: number, query: PaginationQueryDto) {
    await this.findOne(id);
    const { page, limit } = query;
    const [data, total] = await this.batchesRepository.findAndCount({
      where: { productId: id },
      order: { expirationDate: 'ASC', batchId: 'ASC' },
      skip: toSkip(page, limit),
      take: limit,
    });
    return paginated(data, total, page, limit);
  }

  async update(id: number, dto: UpdateProductDto): Promise<Product> {
    const product = await this.findOne(id);
    await this.assertReferences(dto.categoryId, dto.supplierId);
    Object.assign(product, dto);
    return this.productsRepository.save(product);
  }

  async remove(id: number): Promise<void> {
    const product = await this.findOne(id);
    await this.productsRepository.remove(product);
  }

  private async activeTotals(): Promise<Map<number, number>> {
    const rows = await this.batchesRepository
      .createQueryBuilder('b')
      .select('b.productId', 'productId')
      .addSelect('SUM(b.quantity)', 'total')
      .where('b.status = :status', { status: BatchStatus.ACTIVE })
      .groupBy('b.productId')
      .getRawMany<{ productId: number; total: string }>();
    return new Map(rows.map((r) => [Number(r.productId), Number(r.total)]));
  }

  // A category/supplier that does not exist gives a clean 404 instead of a database error.
  private async assertReferences(categoryId?: number | null, supplierId?: number | null) {
    const manager = this.productsRepository.manager;
    if (categoryId != null && !(await manager.existsBy(Category, { categoryId }))) {
      throw notFound('category', categoryId);
    }
    if (supplierId != null && !(await manager.existsBy(Supplier, { supplierId }))) {
      throw notFound('supplier', supplierId);
    }
  }
}
