import { Module } from '@nestjs/common';
import { GamingconsoleController } from './gamingconsole.controller';
import { GamingconsoleService } from './gamingconsole.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProductEntity } from 'src/products/product.entity';
@Module({
  imports:[TypeOrmModule.forFeature([ProductEntity])],
  controllers: [GamingconsoleController],
  providers: [GamingconsoleService]
})
export class GamingconsoleModule {}
