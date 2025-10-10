// api/src/server.ts
import 'dotenv/config';
import express from 'express';
import pinoHttp from 'pino-http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { basicAuth } from './util/auth.js';
import { jobsRouter } from './routes/jobs.js';
import { logger } from '../../services/src/logger.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PUBLIC_DIR = path.resolve(__dirname, '../public'); // 👈 api/public

const app = express();
app.use(express.json());
app.use(pinoHttp());

app.get('/health', (_, res) => res.json({ ok: true }));

// Sirve el index del panel
app.use('/panel', basicAuth, express.static(PUBLIC_DIR));
// (opcional) asegura el index en /panel (sin /index.html)
app.get('/panel', basicAuth, (_req, res) => {
  res.sendFile(path.join(PUBLIC_DIR, 'index.html'));
});

app.use('/jobs', jobsRouter);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  logger.info(`API listening on http://localhost:${port}`);
});
