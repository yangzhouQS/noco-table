import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import clear from 'clear';
import express from 'express';
import { v4 as uuidv4 } from 'uuid';
import type http from 'http';
import type { Express } from 'express';
import type Sharp from 'sharp';
import { AppModule } from './app.module';
import { AppHooksService } from './services/app-hooks/app-hooks.service';
import * as process from 'node:process';
import requestIp from 'request-ip';
import cookieParser from 'cookie-parser';
import path from 'path';
import { logger } from './utils/logger';

declare const module: any;
export default class NocoTable {
  protected static _this: NocoTable;
  protected static ee: boolean;
  public static readonly env: string = '_noco';
  protected static _httpServer: http.Server;
  protected static _server: Express;

  // ---------
  public static config: any;
  // public static eventEmitter: IEventEmitter;
  public readonly router: express.Router;
  public readonly baseRouter: express.Router;
  public static _ncMeta: any;
  public static _ncAudit: any;
  public static appHooksService: AppHooksService;
  public readonly metaMgr: any;
  public readonly metaMgrv2: any;
  public env: string;

  protected config: any;
  protected requestContext: any;

  public static sharp: typeof Sharp;

  constructor() {
    process.env.PORT = process.env.PORT || '8080';
    // todo: move
    // if env variable NC_MINIMAL_DBS is set, then disable base creation with external sources
    if (process.env.NC_MINIMAL_DBS === 'true') {
      process.env.NC_CONNECT_TO_EXTERNAL_DB_DISABLED = 'true';
    }

    this.router = express.Router();
    this.baseRouter = express.Router();

    clear();
    /******************* prints : end *******************/
  }

  public getConfig(): any {
    return this.config;
  }

  public getToolDir(): string {
    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    return this.getConfig()?.toolDir;
  }

  public static async init(
    param: any,
    httpServer: http.Server,
    server: Express,
  ): Promise<Express> {
    const app = await NestFactory.create(AppModule, {
      bufferLogs: true,
      bodyParser: false,
    });

    app.flushLogs();

    if (module?.hot) {
      module.hot?.accept?.();
      module.hot?.dispose?.(() => app.close());
    }

    try {
      this.sharp = (await import('sharp')).default;
    } catch {
      console.error('init sharp not found');
    }

    this._httpServer = app.getHttpAdapter().getInstance();
    this._server = server;

    // eslint-disable-next-line @typescript-eslint/no-unsafe-member-access
    app.use(requestIp.mw());
    app.use(cookieParser());

    await app.init();
    logger.greet('Nest app initialized');

    // await app.listen(process.env.PORT ?? 3000);
    app.enableShutdownHooks();
    logger.info('Shutdown hooks enabled');

    const dashboardPath = process.env.NC_DASHBOARD_URL ?? '/dashboard';
    server.use(express.static(path.join(__dirname, 'public')));

    if (dashboardPath !== '/' && dashboardPath !== '') {
      server.get('/', (_req, res) => res.redirect(dashboardPath));
    }

    logger.info('Integration initialized');

    return app.getHttpAdapter().getInstance();
  }
}
