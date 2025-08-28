import { Module } from '@nestjs/common';
import { RentalsController } from './rentals.controller';
import { RentalsService } from './rentals.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RentalRequest } from './rental-request.entity/rental-request.entity';
import { Machine } from 'src/machines/machine.entity/machine.entity';
import { MachinesModule } from 'src/machines/machines.module';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([RentalRequest, Machine]),
    MachinesModule,
    UsersModule
  ],
  controllers: [RentalsController],
  providers: [RentalsService]
})
export class RentalsModule {}
