import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Machine } from './machine.entity/machine.entity';
import { CreateMachineDto } from './dto/create-machine.dto';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class MachinesService {
    constructor(
        @InjectRepository(Machine)
        private machineRepository: Repository<Machine>,
        private usersService: UsersService,
    ){}

    async create(dto: CreateMachineDto, jwtPayload: {userId: number}): Promise<Machine> {

        const user = await this.usersService.findById(jwtPayload.userId);
        if (!user) {
            throw new Error('User not found');
        }

        const machine = this.machineRepository.create({
            ...dto,
            createdBy: user,
            isActive: true,
        });

        return this.machineRepository.save(machine);
    }

    async findAll(): Promise<Machine[]> {
        return this.machineRepository.find({ relations: ['createdBy'] });
    }
}
