import 'dotenv/config';
import express from 'express';
import pinoHttp from 'pino-http';

import { jobsRouter } from './routes/jobs.js';
import { basicAuth } from './util/auth.js';


const app = express();
app.use(express.json());
app.use(pinoHttp());

app.get('/health', (_, res) => res.json({ ok: true }));

// Panel mínimo (auth básica)
app.use('/panel', basicAuth, express.static('public'));

// API de jobs
app.use('/jobs', jobsRouter);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});