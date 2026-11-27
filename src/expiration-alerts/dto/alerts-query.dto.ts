import { IsEnum, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { AlertType } from '../entities/expiration-alert.entity';

export class AlertsQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(AlertType, { message: 'alertType must be one of: expired, near_expiration.' })
  alertType?: AlertType;
}
