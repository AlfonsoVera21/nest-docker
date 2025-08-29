import { Controller, Logger } from '@nestjs/common';
import { MessagePattern, Payload } from '@nestjs/microservices';

@Controller()
export class AppListener {
    private readonly logger = new Logger(AppListener.name);

    @MessagePattern('test.topic')
    handleTestEvent(@Payload() message: any) {
        this.logger.log(`Evento recibido de Kafka: ${JSON.stringify(message)}`);
    }
}