import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { UserRole } from '../users/entities/user.entity';
import { Auth } from '../common/decorators/auth.decorator';
import { ParseId } from '../common/pipes/validation.pipe';

@Controller('categories')
export class CategoriesController {
  constructor(private readonly categoriesService: CategoriesService) {}

  // #8
  @Get()
  @Auth()
  findAll(@Query() query: PaginationQueryDto) {
    return this.categoriesService.findAll(query);
  }

  // #9
  @Get(':id')
  @Auth()
  findOne(@Param('id', ParseId) id: number) {
    return this.categoriesService.findOne(id);
  }

  // #10
  @Post()
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  create(@Body() dto: CreateCategoryDto) {
    return this.categoriesService.create(dto);
  }

  // #11
  @Patch(':id')
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  update(@Param('id', ParseId) id: number, @Body() dto: UpdateCategoryDto) {
    return this.categoriesService.update(id, dto);
  }

  // #12
  @Delete(':id')
  @Auth(UserRole.ADMIN)
  @HttpCode(204)
  async remove(@Param('id', ParseId) id: number) {
    await this.categoriesService.remove(id);
  }
}
