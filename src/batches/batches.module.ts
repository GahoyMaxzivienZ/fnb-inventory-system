import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Batch } from './entities/batch.entity';
import { Product } from '../products/entities/product.entity';
import { BatchesService } from './batches.service';
import { BatchesController } from './batches.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Batch, Product])],
  controllers: [BatchesController],
  providers: [BatchesService],
})
export class BatchesModule {}
