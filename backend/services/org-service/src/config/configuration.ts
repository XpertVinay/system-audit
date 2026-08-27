/**
 * @module config/configuration
 * @description Typed configuration factory for org-service.
 */

export interface IOrgServiceConfig {
  readonly service: {
    readonly name: string;
    readonly port: number;
    readonly env: string;
  };
  readonly database: {
    readonly url: string;
    readonly synchronize: boolean;
  };
  readonly jwt: {
    readonly secret: string;
  };
}

export const configuration = (): IOrgServiceConfig => ({
  service: {
    name: process.env.SERVICE_NAME ?? 'org-service',
    port: parseInt(process.env.SERVICE_PORT ?? '3003', 10),
    env: process.env.NODE_ENV ?? 'development',
  },
  database: {
    url: process.env.DATABASE_URL ?? '',
    synchronize: process.env.DB_SYNC === 'true' || process.env.NODE_ENV !== 'production',
  },
  jwt: {
    secret: process.env.JWT_SECRET ?? '',
  },
});
