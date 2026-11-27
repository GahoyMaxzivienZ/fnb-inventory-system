import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Category } from '../../categories/entities/category.entity';
import { Supplier } from '../../suppliers/entities/supplier.entity';
import { Batch } from '../../batches/entities/batch.entity';

@Entity('product')
export class Product {
  @PrimaryGeneratedColumn({ name: 'ProductID' })
  productId: number;

  @Column({ name: 'ProductName', type: 'varchar', length: 150 })
  productName: string;

  // pcs, kg, liters, box, ...
  @Column({ name: 'Unit', type: 'varchar', length: 30 })
  unit: string;

  // Minimum total quantity before the product counts as low stock (>= 0).
  @Column({ name: 'ReorderLevel', type: 'int', default: 0 })
  reorderLevel: number;

  @ManyToOne(() => Category, (category) => category.products, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'CategoryID' })
  category: Category;

  @Column({ name: 'CategoryID', type: 'int', nullable: true })
  categoryId: number | null;

  @ManyToOne(() => Supplier, (supplier) => supplier.products, {
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'SupplierID' })
  supplier: Supplier;

  @Column({ name: 'SupplierID', type: 'int', nullable: true })
  supplierId: number | null;

  @OneToMany(() => Batch, (batch) => batch.product)
  batches: Batch[];

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
