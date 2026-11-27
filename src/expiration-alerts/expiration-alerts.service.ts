import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ExpirationAlert } from './entities/expiration-alert.entity';
import { Batch } from '../batches/entities/batch.entity';
import { User } from '../users/entities/user.entity';
import { CreateExpirationAlertDto } from './dto/create-expiration-alert.dto';
import { AlertsQueryDto } from './dto/alerts-query.dto';
import { MailService } from '../common/mail/mail.service';
import { notFound } from '../common/errors';
import { paginated, toSkip } from '../common/utils/pagination';

@Injectable()
export class ExpirationAlertsService {
  constructor(
    @InjectRepository(ExpirationAlert)
    private readonly alertsRepository: Repository<ExpirationAlert>,
    @InjectRepository(Batch)
    private readonly batchesRepository: Repository<Batch>,
    @InjectRepository(User)
    private readonly usersRepository: Repository<User>,
    private readonly mailService: MailService,
  ) {}

  // Saves the alert, then asks the Email Notification Service to send it.
  async create(dto: CreateExpirationAlertDto): Promise<ExpirationAlert> {
    if (!(await this.batchesRepository.existsBy({ batchId: dto.batchId }))) {
      throw notFound('batch', dto.batchId);
    }
    const user = await this.usersRepository.findOne({ where: { userId: dto.userId } });
    if (!user) throw notFound('user', dto.userId);

    const alert = await this.alertsRepository.save(
      this.alertsRepository.create({ ...dto, emailSent: false }),
    );

    const subject =
      dto.alertType === 'expired' ? 'Expired product alert' : 'Near-expiration product alert';
    alert.emailSent = await this.mailService.send(user.email, subject, dto.message);
    return this.alertsRepository.save(alert);
  }

  async findAll(query: AlertsQueryDto) {
    const { alertType, page, limit } = query;
    const [data, total] = await this.alertsRepository.findAndCount({
      where: alertType ? { alertType } : {},
      order: { alertId: 'DESC' },
      skip: toSkip(page, limit),
      take: limit,
    });
    return paginated(data, total, page, limit);
  }

  async findOne(id: number): Promise<ExpirationAlert> {
    const alert = await this.alertsRepository.findOne({ where: { alertId: id } });
    if (!alert) throw notFound('alert', id);
    return alert;
  }

  async remove(id: number): Promise<void> {
    const alert = await this.findOne(id);
    await this.alertsRepository.remove(alert);
  }
}
