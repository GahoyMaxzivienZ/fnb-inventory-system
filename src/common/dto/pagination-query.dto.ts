import { Type } from 'class-transformer';
import { IsInt, IsOptional, Max, Min } from 'class-validator';

export class PaginationQueryDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'page must be a number.' })
  @Min(1, { message: 'page must be 1 or higher.' })
  page: number = 1;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'limit must be a number.' })
  @Min(1, { message: 'limit must be 1 or higher.' })
  @Max(100, { message: 'limit must not be greater than 100.' })
  limit: number = 10;
}
