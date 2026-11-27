import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { ProductsService } from './products.service';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { ProductsQueryDto } from './dto/products-query.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { UserRole } from '../users/entities/user.entity';
import { Auth } from '../common/decorators/auth.decorator';
import { ParseId } from '../common/pipes/validation.pipe';

@Controller('products')
export class ProductsController {
  constructor(private readonly productsService: ProductsService) {}

  // #18 search / filter, and #27 ?lowStock=true
  @Get()
  @Auth()
  findAll(@Query() query: ProductsQueryDto) {
    return this.productsService.findAll(query);
  }

  // #19
  @Get(':id')
  @Auth()
  findOne(@Param('id', ParseId) id: number) {
    return this.productsService.findOne(id);
  }

  // #23
  @Get(':id/batches')
  @Auth()
  findBatches(@Param('id', ParseId) id: number, @Query() query: PaginationQueryDto) {
    return this.productsService.findBatches(id, query);
  }

  // #20
  @Post()
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  create(@Body() dto: CreateProductDto) {
    return this.productsService.create(dto);
  }

  // #21
  @Patch(':id')
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  update(@Param('id', ParseId) id: number, @Body() dto: UpdateProductDto) {
    return this.productsService.update(id, dto);
  }

  // #22
  @Delete(':id')
  @Auth(UserRole.ADMIN)
  @HttpCode(204)
  async remove(@Param('id', ParseId) id: number) {
    await this.productsService.remove(id);
  }
}
