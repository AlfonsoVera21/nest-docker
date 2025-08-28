import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RentalRequest } from './rental-request.entity/rental-request.entity';
import { CreateRentalDto } from './dto/create-rentals.dto';
import { Machine } from 'src/machines/machine.entity/machine.entity';
import { User } from 'src/users/user.entity/user.entity';

@Injectable()
export class RentalsService {
    constructor(
        @InjectRepository(RentalRequest) private rentalRepository: Repository<RentalRequest>,
        @InjectRepository(Machine) private machineRepository: Repository<Machine>,
    ){}

    async createRental( dto: CreateRentalDto, user: User ): Promise<RentalRequest> {
        const machine = await this.machineRepository.findOneBy({id: dto.machineId});
        if (!machine) {
            throw new Error(`Machine with ID ${dto.machineId} not found`);
        }
        const rental = this.rentalRepository.create({
            startDate: dto.startDate,
            endDate: dto.endDate,
            user: { id: user.id } as User,
            machine: machine,
            status: 'pending',
        });
        return this.rentalRepository.save(rental);
    }

    async getRentalsByUser(userId: number): Promise<RentalRequest[]> {
        return this.rentalRepository.find({
            where: { user: { id: userId } },
            relations: ['machine', 'user'],
        });
    }


}
