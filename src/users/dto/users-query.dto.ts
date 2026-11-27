import { IsEnum, IsOptional } from 'class-validator';
import { PaginationQueryDto } from '../../common/dto/pagination-query.dto';
import { UserRole } from '../entities/user.entity';

export class UsersQueryDto extends PaginationQueryDto {
  @IsOptional()
  @IsEnum(UserRole, { message: 'role must be one of: admin, manager, staff.' })
  role?: UserRole;
}
