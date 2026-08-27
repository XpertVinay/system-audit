/**
 * @file main.ts
 * @description Bootstrap entrypoint for user-service (Port 3002).
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { createLogger } from '@systemaudit/shared-utils';
import { AppModule } from './app.module';
import { USER_SERVICE_CONSTANTS } from './constants/user-service.constants';

const logger = createLogger({ serviceName: USER_SERVICE_CONSTANTS.SERVICE_NAME });

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: false });

  app.setGlobalPrefix(USER_SERVICE_CONSTANTS.API_PREFIX);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('SystemAudit — User Service API')
    .setDescription('User profile, preferences, and account management API endpoints')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.SERVICE_PORT ? parseInt(process.env.SERVICE_PORT, 10) : USER_SERVICE_CONSTANTS.DEFAULT_PORT;
  await app.listen(port);

  logger.info(`👤 User Service running on http://localhost:${port}/${USER_SERVICE_CONSTANTS.API_PREFIX}`);
  logger.info(`📚 Swagger docs at http://localhost:${port}/api/docs`);
}

void bootstrap();
