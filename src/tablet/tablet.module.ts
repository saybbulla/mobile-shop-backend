import { Module } from '@nestjs/common';
import { TabletService } from './tablet.service';
import { TabletController } from './tablet.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  providers: [TabletService],
  controllers: [TabletController]
})
export class TabletModule {}
