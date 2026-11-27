import { IsEnum, IsInt, IsOptional, Matches, Min } from 'class-validator';
import { BatchStatus } from '../entities/batch.entity';
import { DATE_RULE } from './create-batch.dto';

export class UpdateBatchDto {
  @IsOptional()
  @IsInt({ message: 'quantity must be a number.' })
  @Min(0)
  quantity?: number;

  @IsOptional()
  @Matches(DATE_RULE, { message: 'dateReceived must be a valid date (YYYY-MM-DD).' })
  dateReceived?: string;

  @IsOptional()
  @Matches(DATE_RULE, { message: 'expirationDate must be a valid date (YYYY-MM-DD).' })
  expirationDate?: string;

  @IsOptional()
  @IsEnum(BatchStatus, { message: 'status must be one of: active, expired, disposed.' })
  status?: BatchStatus;
}
