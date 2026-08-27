/**
 * @module config/configuration
 * @description Typed configuration factory for user-service.
 */

export interface IUserServiceConfig {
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

export const configuration = (): IUserServiceConfig => ({
  service: {
    name: process.env.SERVICE_NAME ?? 'user-service',
    port: parseInt(process.env.SERVICE_PORT ?? '3002', 10),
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
