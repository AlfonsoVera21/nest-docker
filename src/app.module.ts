import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { OcrModule } from './ocr/ocr.module';
import { ConfigModule } from '@nestjs/config';
import { ItemsModule } from './items/items.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Item } from './items/items.entity';
import { User } from './users/user.entity/user.entity';
import { Machine } from './machines/machine.entity/machine.entity';
import { RentalRequest } from './rentals/rental-request.entity/rental-request.entity';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { MachinesModule } from './machines/machines.module';
import { RentalsModule } from './rentals/rentals.module';
import { KafkaModule } from './kafka/kafka.module';
import { AppListener } from './app.listener';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'db',
      port: 5432,
      username: 'postgres',
      password: 'postgres',
      database: 'nestjsdb',
      entities: [Item, User, Machine, RentalRequest],
      synchronize: true,
      logging: true,
    }),
    OcrModule,
    ItemsModule,
    AuthModule,
    UsersModule,
    MachinesModule,
    RentalsModule,
    KafkaModule,
  ],
  controllers: [AppController, AppListener],
  providers: [AppService],
})
export class AppModule {}
