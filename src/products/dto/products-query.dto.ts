import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';

export class ProductsQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsString()
  search?: string;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'categoryId must be a number.' })
  categoryId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'supplierId must be a number.' })
  supplierId?: number;

  // GET /products?lowStock=true
  @IsOptional()
  @IsIn(['true'], { message: 'lowStock must be true.' })
  lowStock?: string;
}
