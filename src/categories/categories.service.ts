import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Category } from './entities/category.entity';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { notFound } from '../common/errors';
import { paginated, toSkip } from '../common/utils/pagination';

@Injectable()
export class CategoriesService {
  constructor(
    @InjectRepository(Category)
    private readonly categoriesRepository: Repository<Category>,
  ) {}

  create(dto: CreateCategoryDto): Promise<Category> {
    return this.categoriesRepository.save(this.categoriesRepository.create(dto));
  }

  async findAll(query: PaginationQueryDto) {
    const { page, limit } = query;
    const [data, total] = await this.categoriesRepository.findAndCount({
      order: { categoryId: 'ASC' },
      skip: toSkip(page, limit),
      take: limit,
    });
    return paginated(data, total, page, limit);
  }

  async findOne(id: number): Promise<Category> {
    const category = await this.categoriesRepository.findOne({ where: { categoryId: id } });
    if (!category) throw notFound('category', id);
    return category;
  }

  async update(id: number, dto: UpdateCategoryDto): Promise<Category> {
    const category = await this.findOne(id);
    Object.assign(category, dto);
    return this.categoriesRepository.save(category);
  }

  async remove(id: number): Promise<void> {
    const category = await this.findOne(id);
    await this.categoriesRepository.remove(category);
  }
}
