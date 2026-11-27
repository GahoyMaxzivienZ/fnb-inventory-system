import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Batch } from '../../batches/entities/batch.entity';
import { User } from '../../users/entities/user.entity';

export enum AlertType {
  EXPIRED = 'expired',
  NEAR_EXPIRATION = 'near_expiration',
}

@Entity('expirationalert')
export class ExpirationAlert {
  @PrimaryGeneratedColumn({ name: 'AlertID' })
  alertId: number;

  @ManyToOne(() => Batch, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'BatchID' })
  batch: Batch;

  @Column({ name: 'BatchID', type: 'int' })
  batchId: number;

  // The user who receives the alert.
  @ManyToOne(() => User, { nullable: false, onDelete: 'CASCADE' })
  @JoinColumn({ name: 'UserID' })
  user: User;

  @Column({ name: 'UserID', type: 'int' })
  userId: number;

  @Column({ name: 'AlertType', type: 'enum', enum: AlertType })
  alertType: AlertType;

  @Column({ name: 'Message', type: 'varchar', length: 255 })
  message: string;

  @Column({ name: 'EmailSent', type: 'boolean', default: false })
  emailSent: boolean;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
