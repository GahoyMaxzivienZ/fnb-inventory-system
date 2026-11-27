import { IsEnum, IsInt, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { AlertType } from '../entities/expiration-alert.entity';

// emailSent is NOT in the body: the server sets it after the email attempt.
export class CreateExpirationAlertDto {
  @IsInt({ message: 'batchId must be a number.' })
  batchId: number;

  @IsInt({ message: 'userId must be a number.' })
  userId: number;

  @IsEnum(AlertType, { message: 'alertType must be one of: expired, near_expiration.' })
  alertType: AlertType;

  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  message: string;
}
