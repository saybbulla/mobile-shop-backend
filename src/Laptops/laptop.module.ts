import { Module } from '@nestjs/common';
import { AccessoriesController } from './laptop.controller';
import { AccessoriesService } from './laptop.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  controllers: [AccessoriesController],
  providers: [AccessoriesService]
})
export class AccessoriesModule {}
