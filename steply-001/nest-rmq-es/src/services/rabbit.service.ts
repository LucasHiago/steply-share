import { Injectable, OnModuleDestroy, OnModuleInit } from "@nestjs/common";
import * as amqp from 'amqplib';
import type { Connection, Channel, ConsumeMessage } from "amqplib";
import { ElasticLoggerService } from "./elastic-logger.service";

@Injectable()
export class RabbitService implements OnModuleInit, OnModuleDestroy {
  private conn!: Connection;
  private ch!: Channel;
  private queue = process.env.RABBIT_QUEUE || 'demo.queue';
  private url = process.env.RABBIT_URL || 'amqp://guest:guest@localhost:5672';

  constructor(private readonly logger: ElasticLoggerService){}

  async onModuleInit() {
    this.conn = await amqp.connect(this.url);
    this.ch = await this.conn.createChannel();
    await this.ch.assertQueue(this.queue, { durable: false });

    await this.ch.consume(this.queue, async (msg: ConsumeMessage) => {
      if(!msg) return;

      const content = msg.content.toString();
      await this.logger.log('Mensagem consumida', 'info', { queue: this.queue, content });
      this.ch.ack(msg);
    });
  }

  async onModuleDestroy() {
    if(this.ch) await this.ch.close();
    if(this.conn) await this.conn.close();
  }

  async publish(payload: any) {
    const data = Buffer.from(JSON.stringify(payload));
    this.ch.sendToQueue(this.queue, data);
    await this.logger.log('Mensagem publicada', 'info', { queue: this.queue, payload });
  }
}