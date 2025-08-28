import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { User } from 'src/users/user.entity/user.entity';
import { RentalRequest } from 'src/rentals/rental-request.entity/rental-request.entity';

@Entity()
export class Machine {

    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column()
    description: string;

    @Column({ default: true })
    isActive: boolean;

    @ManyToOne(() => User, user => user.machines)
    createdBy: User;
    
    @OneToMany(() => RentalRequest, rental => rental.machine)
    rentals: RentalRequest[];

    @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    createdAt: Date;

    @Column({ type: 'timestamp', nullable: true })
    updatedAt: Date;

}