import { postgresAdapter } from '@payloadcms/db-postgres';
import { buildConfig } from 'payload';

import { Articles } from './collections/Articles';
import { Categories } from './collections/Categories';
import { Users } from './collections/Users';

const payloadSecret = process.env.PAYLOAD_SECRET ?? 'dev-secret';
const databaseUrl =
  process.env.DATABASE_URL ?? 'postgresql://postgres:postgres@localhost:5432/mydigital_id';
const frontendUrl = process.env.FRONTEND_URL ?? 'http://localhost:3000';
const backendUrl = process.env.BACKEND_URL ?? 'http://localhost:3001';

export default buildConfig({
  secret: payloadSecret,
  serverURL: backendUrl,
  admin: {
    user: 'users',
  },
  cors: [frontendUrl].filter(Boolean),
  csrf: [frontendUrl].filter(Boolean),
  db: postgresAdapter({
    pool: {
      connectionString: databaseUrl,
    },
  }),
  collections: [Users, Categories, Articles],
});
