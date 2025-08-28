import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { RentalsService } from './rentals.service';
import { ApiTags, ApiBearerAuth } from '@nestjs/swagger';
import { CreateRentalDto } from './dto/create-rentals.dto';
import { AuthGuard } from '@nestjs/passport';

@ApiTags('rentals')
@ApiBearerAuth()
@Controller('rentals')
export class RentalsController {
    constructor(
        private readonly rentalsService: RentalsService
    ) {}

    @Post()
    @UseGuards(AuthGuard('jwt'))
    async create(@Body() dto: CreateRentalDto, @Req() req) {
        return this.rentalsService.createRental(dto, req.user);

    }

    @Get()
    @UseGuards(AuthGuard('jwt'))
    async findByUser(@Req() req) {
        return this.rentalsService.getRentalsByUser(req.user.id);
    }
}
