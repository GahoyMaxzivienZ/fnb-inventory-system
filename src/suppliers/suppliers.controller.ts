import { Body, Controller, Delete, Get, HttpCode, Param, Patch, Post, Query } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
import { CreateSupplierDto } from './dto/create-supplier.dto';
import { UpdateSupplierDto } from './dto/update-supplier.dto';
import { PaginationQueryDto } from '../common/dto/pagination-query.dto';
import { UserRole } from '../users/entities/user.entity';
import { Auth } from '../common/decorators/auth.decorator';
import { ParseId } from '../common/pipes/validation.pipe';

@Controller('suppliers')
export class SuppliersController {
  constructor(private readonly suppliersService: SuppliersService) {}

  // #13
  @Get()
  @Auth()
  findAll(@Query() query: PaginationQueryDto) {
    return this.suppliersService.findAll(query);
  }

  // #14
  @Get(':id')
  @Auth()
  findOne(@Param('id', ParseId) id: number) {
    return this.suppliersService.findOne(id);
  }

  // #15
  @Post()
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  create(@Body() dto: CreateSupplierDto) {
    return this.suppliersService.create(dto);
  }

  // #16
  @Patch(':id')
  @Auth(UserRole.MANAGER, UserRole.ADMIN)
  update(@Param('id', ParseId) id: number, @Body() dto: UpdateSupplierDto) {
    return this.suppliersService.update(id, dto);
  }

  // #17
  @Delete(':id')
  @Auth(UserRole.ADMIN)
  @HttpCode(204)
  async remove(@Param('id', ParseId) id: number) {
    await this.suppliersService.remove(id);
  }
}
