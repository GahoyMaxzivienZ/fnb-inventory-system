import { Column, CreateDateColumn, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Product } from '../../products/entities/product.entity';

@Entity('supplier')
export class Supplier {
  @PrimaryGeneratedColumn({ name: 'SupplierID' })
  supplierId: number;

  @Column({ name: 'SupplierName', type: 'varchar', length: 150 })
  supplierName: string;

  @Column({ name: 'ContactNumber', type: 'varchar', length: 20, nullable: true })
  contactNumber: string | null;

  @Column({ name: 'Email', type: 'varchar', length: 150, nullable: true })
  email: string | null;

  @Column({ name: 'Address', type: 'varchar', length: 255, nullable: true })
  address: string | null;

  @OneToMany(() => Product, (product) => product.supplier)
  products: Product[];

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
