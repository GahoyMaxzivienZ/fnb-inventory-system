import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ExpirationAlert } from './entities/expiration-alert.entity';
import { Batch } from '../batches/entities/batch.entity';
import { User } from '../users/entities/user.entity';
import { MailModule } from '../common/mail/mail.module';
import { ExpirationAlertsService } from './expiration-alerts.service';
import { ExpirationAlertsController } from './expiration-alerts.controller';

@Module({
  imports: [TypeOrmModule.forFeature([ExpirationAlert, Batch, User]), MailModule],
  controllers: [ExpirationAlertsController],
  providers: [ExpirationAlertsService],
})
export class ExpirationAlertsModule {}
