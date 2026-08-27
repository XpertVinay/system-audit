/**
 * @module logger
 * @description Structured logger with request-ID and tenant-ID context.
 *
 * Purpose: Provide consistent, structured logging across all services.
 * Security: Never logs PII — use redaction filters (R-021).
 * Dependencies: pino
 */

import pino from 'pino';

/**
 * Logger configuration interface.
 * Interface Segregation: Only expose what consumers need.
 */
interface ILoggerOptions {
  readonly serviceName: string;
  readonly level?: string;
}

/**
 * Creates a configured Pino logger instance for a service.
 *
 * @param options - Logger configuration
 * @returns Configured pino logger instance
 *
 * @example
 * ```typescript
 * const logger = createLogger({ serviceName: 'auth-service' });
 * logger.info({ requestId: 'req-123' }, 'User authenticated');
 * ```
 */
export function createLogger(options: ILoggerOptions): pino.Logger {
  return pino({
    name: options.serviceName,
    level: options.level ?? (process.env.NODE_ENV === 'production' ? 'info' : 'debug'),
    timestamp: pino.stdTimeFunctions.isoTime,
    formatters: {
      level: (label: string) => ({ level: label }),
    },
    redact: {
      paths: [
        'req.headers.authorization',
        'req.headers.cookie',
        'password',
        'refreshToken',
        'accessToken',
        'secret',
        'token',
      ],
      censor: '[REDACTED]',
    },
    transport:
      process.env.LOG_PRETTY === 'true'
        ? {
            target: 'pino-pretty',
            options: {
              colorize: true,
              translateTime: 'SYS:standard',
              ignore: 'pid,hostname',
            },
          }
        : undefined,
  });
}

/** Default logger instance for quick usage. */
export const logger = createLogger({ serviceName: 'systemaudit' });
