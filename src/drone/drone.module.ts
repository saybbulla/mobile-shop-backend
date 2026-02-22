import { Module } from '@nestjs/common';
import { DroneController } from './drone.controller';
import { DroneService } from './drone.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  controllers: [DroneController],
  providers: [DroneService]
})
export class DroneModule {}
