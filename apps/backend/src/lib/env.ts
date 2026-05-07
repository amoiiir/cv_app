import { z } from 'zod';

const envSchema = z.object({
  PAYLOAD_SECRET: z.string().min(1).default('dev-secret'),
  DATABASE_URL: z.string().url().default('postgresql://postgres:postgres@localhost:5432/mydigital_id'),
  FRONTEND_URL: z.string().url().optional(),
  BACKEND_URL: z.string().url().optional(),
  PORT: z.coerce.number().int().positive().default(3001),
});

export function getRuntimeEnv() {
  return envSchema.parse(process.env);
}
