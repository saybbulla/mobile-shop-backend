import { Module } from '@nestjs/common';
import { AddoffermobileService } from './addoffermobile.service';
import { AddoffermobileController } from './addoffermobile.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';

@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  providers: [AddoffermobileService],
  controllers: [AddoffermobileController],
  exports:[AddoffermobileService]
})
export class AddoffermobileModule {}
