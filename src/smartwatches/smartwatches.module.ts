import { Module } from '@nestjs/common';
import { SmartwatchesController } from './smartwatches.controller';
import { SmartwatchesService } from './smartwatches.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  controllers: [SmartwatchesController],
  providers: [SmartwatchesService]
})
export class SmartwatchesModule {}
