import cors from 'cors';
import dotenv from 'dotenv';
import express from 'express';
import { jwtVerify } from 'jose';
import path from 'node:path';
import { getPayload } from 'payload';
import { fileURLToPath } from 'node:url';

import config from './payload.config';
import { getRuntimeEnv } from './lib/env';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../../.env') });
dotenv.config();

const env = getRuntimeEnv();
const app = express();

app.use(
  cors({
    origin: env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
  }),
);
app.use(express.json());

const payload = await getPayload({ config });

async function requireAuth(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.header('authorization');

  if (!authHeader?.startsWith('Bearer ')) {
    res.status(401).json({ message: 'Unauthorized' });
    return;
  }

  const token = authHeader.slice('Bearer '.length);

  try {
    await jwtVerify(token, new TextEncoder().encode(env.PAYLOAD_SECRET));
    next();
  } catch {
    res.status(401).json({ message: 'Unauthorized' });
  }
}

app.get('/health', (_req, res) => {
  res.json({ ok: true });
});

app.post('/api/users/login', async (req, res) => {
  try {
    const { email, password } = req.body as { email?: string; password?: string };

    if (!email || !password) {
      res.status(400).json({ message: 'Email and password are required.' });
      return;
    }

    const result = await payload.login({
      collection: 'users',
      data: { email, password },
    });

    res.json(result);
  } catch {
    res.status(401).json({ message: 'Invalid credentials.' });
  }
});

app.get('/api/categories', requireAuth, async (req, res) => {
  try {
    const result = await payload.find({
      collection: 'categories',
      limit: Number(req.query.limit ?? 100),
      sort: String(req.query.sort ?? 'sortOrder'),
      depth: Number(req.query.depth ?? 0),
    });

    res.json(result);
  } catch {
    res.status(500).json({ message: 'Unable to fetch categories.' });
  }
});

app.get('/api/articles', requireAuth, async (req, res) => {
  try {
    const result = await payload.find({
      collection: 'articles',
      limit: Number(req.query.limit ?? 100),
      sort: String(req.query.sort ?? '-sortDate'),
      depth: Number(req.query.depth ?? 1),
    });

    res.json(result);
  } catch {
    res.status(500).json({ message: 'Unable to fetch articles.' });
  }
});

app.listen(env.PORT, () => {
  console.log(`Backend ready on http://localhost:${env.PORT}`);
});
