import { Controller, Get, Query } from '@nestjs/common';
import { ElasticLoggerService } from './services/elastic-logger.service';
import { RabbitService } from './services/rabbit.service';

@Controller()
export class AppController {
  constructor(
    private readonly logger: ElasticLoggerService,
    private readonly rabbit: RabbitService
  ) {}

  @Get('ping')
  async ping(@Query('msg') msg = 'hello') {
    await this.logger.log('Ping recebido', 'info', { msg });
    return {
      ok: true,
      msg
    }
  }

  @Get('publish')
  async publish(@Query('text') text = 'evento demo') {
    await this.rabbit.publish({ text, at: new Date().toDateString() });
    return {
      published: true,
      text
    }
  }
}
