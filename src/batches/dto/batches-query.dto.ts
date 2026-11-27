import { Type } from 'class-transformer';
import { IsEnum, IsIn, IsInt, IsOptional, Min } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { BatchStatus } from '../entities/batch.entity';

export class BatchesQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(BatchStatus, { message: 'status must be one of: active, expired, disposed.' })
  status?: BatchStatus;

  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'productId must be a number.' })
  productId?: number;

  // GET /batches?expiration=expired  (expired product detection)
  @IsOptional()
  @IsIn(['expired'], { message: 'expiration must be the value expired.' })
  expiration?: string;

  // GET /batches?expiresWithinDays=7  (near-expiration alerts)
  @IsOptional()
  @Type(() => Number)
  @IsInt({ message: 'expiresWithinDays must be a positive number.' })
  @Min(1, { message: 'expiresWithinDays must be a positive number.' })
  expiresWithinDays?: number;
}
