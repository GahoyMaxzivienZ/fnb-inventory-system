import { IsInt, IsNotEmpty, IsOptional, IsString, MaxLength, Min } from 'class-validator';

export class CreateProductDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  productName: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(30)
  unit: string;

  @IsOptional()
  @IsInt({ message: 'reorderLevel must be a number.' })
  @Min(0)
  reorderLevel?: number;

  @IsOptional()
  @IsInt({ message: 'categoryId must be a number.' })
  categoryId?: number | null;

  @IsOptional()
  @IsInt({ message: 'supplierId must be a number.' })
  supplierId?: number | null;
}
