import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from '../../products/entities/product.entity';

@Entity('category')
export class Category {
  @PrimaryGeneratedColumn({ name: 'CategoryID' })
  categoryId: number;

  @Column({ name: 'CategoryName', type: 'varchar', length: 100 })
  categoryName: string;

  @Column({ name: 'Description', type: 'text', nullable: true })
  description: string | null;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
