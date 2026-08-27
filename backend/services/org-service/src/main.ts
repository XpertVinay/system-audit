/**
 * @file main.ts
 * @description Bootstrap entrypoint for org-service (Port 3003).
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { createLogger } from '@systemaudit/shared-utils';
import { AppModule } from './app.module';
import { ORG_SERVICE_CONSTANTS } from './constants/org-service.constants';

const logger = createLogger({ serviceName: ORG_SERVICE_CONSTANTS.SERVICE_NAME });

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { logger: false });

  app.setGlobalPrefix(ORG_SERVICE_CONSTANTS.API_PREFIX);
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('SystemAudit — Organization Service API')
    .setDescription('Organization management, tenant provisioning, and member invitation API endpoints')
    .setVersion('1.0.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.SERVICE_PORT ? parseInt(process.env.SERVICE_PORT, 10) : ORG_SERVICE_CONSTANTS.DEFAULT_PORT;
  await app.listen(port);

  logger.info(`🏢 Organization Service running on http://localhost:${port}/${ORG_SERVICE_CONSTANTS.API_PREFIX}`);
  logger.info(`📚 Swagger docs at http://localhost:${port}/api/docs`);
}

void bootstrap();
