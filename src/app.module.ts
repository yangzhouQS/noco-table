import { MiddlewareConsumer, Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { EventEmitterModule as NestJsEventEmitter } from '@nestjs/event-emitter';
import appConfig from './app.config';

const nocoTableModule = {
  imports: [
    NestJsEventEmitter.forRoot(),
    ConfigModule.forRoot({
      load: [() => appConfig],
      isGlobal: true,
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
};

@Module(nocoTableModule)
export class AppModule {
  configure(consumer: MiddlewareConsumer) {
    // consumer.apply().forRoutes('*');
  }
}
