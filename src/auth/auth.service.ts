import { Inject, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ClientKafka } from '@nestjs/microservices';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(
        private jwtService : JwtService,
        private usersService: UsersService,
        @Inject('KAFKA_SERVICE') private readonly kafkaClient: ClientKafka,
    ) { }

    async validateOAuthLogin(email: string, name: string) {
        const user = await this.usersService.findOrCreate({email, name});
        const payload = { email: user.email, sub: user.id };

        this.kafkaClient.emit('user.login',{
            userId    : user.id,
            name      : user.name,
            email     : user.email,
            timestamp : new Date().toISOString(),
        })

        return {
            accessToken: this.jwtService.sign(payload),
        };
    }

    async sendTestEvent() {
        const message = { msg: 'Hola desde NestJS', timestamp: new Date().toISOString() };
            this.kafkaClient.emit('test.topic', { value: JSON.stringify(message) });
        return 'Evento enviado a Kafka';
    }
}
