import cors from 'cors';
import express from 'express';
import NocoTable from './noco-table';
const server = express();

server.enable('trust proxy');
server.disable('etag');
server.disable('x-powered-by');
server.use(
  cors({
    exposedHeaders: 'xc-db-response',
  }),
);

function bootstrap() {
  const httpServer = server.listen(process.env.PORT || 8080, async () => {
    console.log(`http://127.0.0.1:${process.env.PORT || 8080}`);
    server.use(await NocoTable.init({}, httpServer, server));
  });
}
bootstrap();
