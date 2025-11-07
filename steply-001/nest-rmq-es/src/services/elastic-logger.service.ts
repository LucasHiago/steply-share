import { Injectable, OnModuleInit } from "@nestjs/common";
import { Client } from '@elastic/elasticsearch';

@Injectable()
export class ElasticLoggerService implements OnModuleInit {
  private client!: Client;
  private index!: string;

  onModuleInit() {
    this.client = new Client({ node: process.env.ELASTIC_NODE || 'http://localhost:9200' });
    this.index = process.env.ELASTIC_INDEX || 'logs-app';
  }

  async log(message: string, level: 'info' | 'warn' | 'erro' = 'info', extra: Record<string, any> = {}) {
    const body = {
      '@timestamp': new Date().toISOString(), level, message, ...extra
    };

    await this.client.index({ index: this.index, document: body });
  }
}