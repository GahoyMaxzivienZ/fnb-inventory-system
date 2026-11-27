import { NestFactory } from '@nestjs/core';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcryptjs';
import { AppModule } from './app.module';
import { User, UserRole } from './users/entities/user.entity';
import { Category } from './categories/entities/category.entity';
import { Supplier } from './suppliers/entities/supplier.entity';
import { Product } from './products/entities/product.entity';
import { Batch } from './batches/entities/batch.entity';
import { addDaysString } from './common/utils/dates';

// Run with: npm run seed
// Creates demo accounts (admin, manager, staff) and sample inventory data.
// Safe to run again: it skips anything that already exists.
async function seed() {
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error'] });
  const ds = app.get(DataSource);

  const password = process.env.SEED_PASSWORD;
  if (!password) {
    throw new Error('Set SEED_PASSWORD in your .env file before running the seed.');
  }

  // ---- users ----
  const users = ds.getRepository(User);
  const accounts = [
    { fullName: 'Admin User', email: 'admin@fnb.com', role: UserRole.ADMIN },
    { fullName: 'Manager User', email: 'manager@fnb.com', role: UserRole.MANAGER },
    { fullName: 'Staff User', email: 'staff@fnb.com', role: UserRole.STAFF },
  ];
  for (const account of accounts) {
    if (!(await users.existsBy({ email: account.email }))) {
      await users.save(
        users.create({ ...account, password: await bcrypt.hash(password, 10) }),
      );
      console.log(`Created ${account.role}: ${account.email}`);
    }
  }
  const admin = await users.findOneByOrFail({ email: 'admin@fnb.com' });

  // ---- sample inventory ----
  if ((await ds.getRepository(Category).count()) === 0) {
    const categories = await ds.getRepository(Category).save([
      { categoryName: 'Dairy', description: 'Milk, cheese, and yogurt' },
      { categoryName: 'Beverages', description: 'Juices and bottled drinks' },
      { categoryName: 'Dry Goods', description: 'Rice, flour, and sugar' },
    ]);
    const suppliers = await ds.getRepository(Supplier).save([
      { supplierName: 'FreshFarm Trading', contactNumber: '09171234567', email: 'sales@freshfarm.ph', address: 'Imus, Cavite' },
      { supplierName: 'CoolSip Distributors', contactNumber: '09181234567', email: 'orders@coolsip.ph', address: 'Bacoor, Cavite' },
    ]);
    const products = await ds.getRepository(Product).save([
      { productName: 'Fresh Milk 1L', unit: 'liters', reorderLevel: 20, categoryId: categories[0].categoryId, supplierId: suppliers[0].supplierId },
      { productName: 'Orange Juice 500ml', unit: 'pcs', reorderLevel: 30, categoryId: categories[1].categoryId, supplierId: suppliers[1].supplierId },
      { productName: 'Cheddar Cheese 200g', unit: 'pcs', reorderLevel: 15, categoryId: categories[0].categoryId, supplierId: suppliers[0].supplierId },
      { productName: 'Brown Sugar 1kg', unit: 'kg', reorderLevel: 10, categoryId: categories[2].categoryId, supplierId: suppliers[1].supplierId },
    ]);
    // Dates are relative to today, so the demo always has expired, near-expiration, and healthy batches.
    await ds.getRepository(Batch).save([
      { productId: products[1].productId, quantity: 12, dateReceived: addDaysString(-20), expirationDate: addDaysString(-8) },
      { productId: products[3].productId, quantity: 5, dateReceived: addDaysString(-30), expirationDate: addDaysString(-3) },
      { productId: products[1].productId, quantity: 24, dateReceived: addDaysString(-5), expirationDate: addDaysString(4) },
      { productId: products[0].productId, quantity: 50, dateReceived: addDaysString(-3), expirationDate: addDaysString(7) },
      { productId: products[0].productId, quantity: 40, dateReceived: addDaysString(-1), expirationDate: addDaysString(14) },
      { productId: products[2].productId, quantity: 60, dateReceived: addDaysString(-2), expirationDate: addDaysString(60) },
    ].map((b) => ({ ...b, addedByUserId: admin.userId })));
    console.log('Created sample categories, suppliers, products, and batches.');
  }

  await app.close();
  console.log('Seed finished.');
}

seed().catch((error) => {
  console.error(error);
  process.exit(1);
});
