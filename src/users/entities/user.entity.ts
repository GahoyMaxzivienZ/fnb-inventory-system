import { Exclude } from 'class-transformer';
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm';

export enum UserRole {
  ADMIN = 'admin',
  MANAGER = 'manager',
  STAFF = 'staff',
}

// Table and column names follow the Laboratory 04 Data Dictionary.
@Entity('user')
export class User {
  @PrimaryGeneratedColumn({ name: 'UserID' })
  userId: number;

  @Column({ name: 'FullName', type: 'varchar', length: 100 })
  fullName: string;

  @Column({ name: 'Email', type: 'varchar', length: 150, unique: true })
  email: string;

  // bcrypt hash. @Exclude keeps it out of every JSON response.
  @Exclude({ toPlainOnly: true })
  @Column({ name: 'Password', type: 'varchar', length: 255 })
  password: string;

  @Column({ name: 'Role', type: 'enum', enum: UserRole, default: UserRole.STAFF })
  role: UserRole;

  @CreateDateColumn({ name: 'CreatedAt' })
  createdAt: Date;
}
