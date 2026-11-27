import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Product } from '../../products/entities/product.entity';
import { User } from '../../users/entities/user.entity';

export enum BatchStatus {
  ACTIVE = 'active',
  EXPIRED = 'expired',
  DISPOSED = 'disposed',
}

// One stock-in of a product. The same product can have many batches,
// each with its own expiration date. This is what makes expiration tracking possible.
@Entity('batch')
export class Batch {
  @PrimaryGeneratedColumn({ name: 'BatchID' })
  batchId: number;

  @ManyToOne(() => Product, (product) => product.batches, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn({ name: 'ProductID' })
  product: Product;

  @Column({ name: 'ProductID', type: 'int' })
  productId: number;

  @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'AddedByUserID' })
  addedBy: User;

  @Column({ name: 'AddedByUserID', type: 'int', nullable: true })
  addedByUserId: number | null;

  @Column({ name: 'Quantity', type: 'int' })
  quantity: number;

  @Column({ name: 'DateReceived', type: 'date' })
  dateReceived: string;

  @Column({ name: 'ExpirationDate', type: 'date' })
  expirationDate: string;

  @Column({ name: 'Status', type: 'enum', enum: BatchStatus, default: BatchStatus.ACTIVE })
  status: BatchStatus;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
