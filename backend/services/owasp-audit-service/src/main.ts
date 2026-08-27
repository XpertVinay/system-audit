/**
 * @file main.ts
 * @description Main entry point for SystemAudit OWASP Audit Service.
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

async function bootstrap() {
  const logger = new Logger('OwaspAuditBootstrap');
  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api/v1');

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('SystemAudit — OWASP Compliance Audit API')
    .setDescription('OWASP Top 10 Web (2025) & Mobile (2024) evaluation engine (Port 3007)')
    .setVersion('1.0')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 3007;
  await app.listen(port);
  logger.log(`OWASP Audit Service is running on port ${port}`);
}

void bootstrap();
