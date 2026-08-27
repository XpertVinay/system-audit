/**
 * @module main
 * @description Auth service entry point.
 *
 * Purpose: Bootstrap NestJS application with global pipes, filters, and middleware.
 * Dependencies: NestJS, Swagger, Pino logger
 * Configuration: All config via environment variables (validated at startup).
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import cookieParser from 'cookie-parser';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { LoggingInterceptor } from './common/interceptors/logging.interceptor';
import { createLogger } from '@systemaudit/shared-utils';
import { AUTH_SERVICE_CONSTANTS } from './constants/auth-service.constants';

async function bootstrap(): Promise<void> {
  const logger = createLogger({ serviceName: AUTH_SERVICE_CONSTANTS.SERVICE_NAME });

  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });

  // Enable cookie parsing middleware for HTTP-Only refresh tokens
  app.use(cookieParser());

  // Global prefix for all routes
  app.setGlobalPrefix(AUTH_SERVICE_CONSTANTS.API_PREFIX);

  // Global validation pipe — validates all incoming DTOs (R-004)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // Global exception filter — structured error responses (R-005)
  app.useGlobalFilters(new HttpExceptionFilter());

  // Global logging interceptor — request/response logging
  app.useGlobalInterceptors(new LoggingInterceptor());

  // CORS configuration
  app.enableCors({
    origin: process.env.CORS_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
  });

  // Swagger/OpenAPI documentation setup
  const swaggerConfig = new DocumentBuilder()
    .setTitle('SystemAudit Auth Service')
    .setDescription('Authentication & OAuth 2.0 API for the SystemAudit platform')
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('auth', 'Authentication endpoints')
    .addTag('health', 'Health check endpoints')
    .build();

  const document = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, document);

  // Graceful shutdown (R-030)
  app.enableShutdownHooks();

  const port = process.env.SERVICE_PORT ?? AUTH_SERVICE_CONSTANTS.DEFAULT_PORT;
  await app.listen(port);

  logger.info(
    `🔐 Auth Service running on http://localhost:${port}/${AUTH_SERVICE_CONSTANTS.API_PREFIX}`,
  );
  logger.info(`📚 Swagger docs at http://localhost:${port}/api/docs`);
}

void bootstrap();
