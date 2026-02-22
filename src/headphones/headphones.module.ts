import { Module } from '@nestjs/common';
import { HeadphonesService } from './headphones.service';
import { HeadphonesController } from './headphones.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';
@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  providers: [HeadphonesService],
  controllers: [HeadphonesController]
})
export class HeadphonesModule {}
