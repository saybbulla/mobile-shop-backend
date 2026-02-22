import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { MobileModule } from './mobile/mobile.module';
import { AccessoriesModule } from './Laptops/laptop.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DashboardModule } from './dashboard/dashboard.module';
import { LoginController } from './login/login.controller';
import { LoginModule } from './login/login.module';
import { RegisterController } from './register/register.controller';
import { RegisterModule } from './register/register.module';
import { AuthModule } from './auth/auth.module';
import { AddoffermobileModule } from './addoffermobile/addoffermobile.module';
import { DroneModule } from './drone/drone.module';
import { GamingconsoleModule } from './gamingconsole/gamingconsole.module';
import { HeadphonesModule } from './headphones/headphones.module';
import { MonitorModule } from './monitor/monitor.module';
import { PerfumeModule } from './perfume/perfume.module';
import { SmartwatchesModule } from './smartwatches/smartwatches.module';
import { TabletModule } from './tablet/tablet.module';
import { WishlistModule } from './wishlist/wishlist.module';
import { CartModule } from './cart/cart.module';



@Module({
  imports: [
    ConfigModule.forRoot({isGlobal: true}),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (ConfigService: ConfigService) => ({
      type:'mysql',
      host:ConfigService.get('DB_HOST'),
      port:ConfigService.get('DB_PORT'),
      username:ConfigService.get('DB_USERNAME'),
      password:ConfigService.get('DB_PASSWORD'),
      database:ConfigService.get('DB_NAME'),
      autoLoadEntities:true,
      synchronize:true
    }),
    }),
    MobileModule, AccessoriesModule, DashboardModule, LoginModule, RegisterModule,AuthModule, AddoffermobileModule, DroneModule, GamingconsoleModule, HeadphonesModule, MonitorModule, PerfumeModule, SmartwatchesModule, TabletModule, WishlistModule, CartModule
  ],
  controllers: [AppController, LoginController, RegisterController],
  providers: [AppService],
})
export class AppModule {}
