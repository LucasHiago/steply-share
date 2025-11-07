import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { ConfigModule } from '@nestjs/config';
import { ElasticLoggerService } from './services/elastic-logger.service';
import { RabbitService } from './services/rabbit.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true
    })
  ],
  controllers: [AppController],
  providers: [ElasticLoggerService, RabbitService],
})
export class AppModule {}
