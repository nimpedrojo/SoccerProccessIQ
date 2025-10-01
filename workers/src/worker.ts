import 'dotenv/config';
import { Worker, QueueEvents } from 'bullmq';
import Redis from 'ioredis';

import { scrapeFutbolAragon } from './jobs/scrapeFutbolAragon.js';

const connection = new Redis(process.env.REDIS_URL ?? 'redis://localhost:6379');

new Worker('scrape.futbolaragon', async job => {
  if (job.name === 'scrape') {
    const { temporada, categoria, jornada } = job.data;
    return await scrapeFutbolAragon({ temporada, categoria, jornada });
  }
}, { connection });

const qe = new QueueEvents('scrape.futbolaragon', { connection });
qe.on('completed', ({ jobId }) => console.log(`[scrape] completed ${jobId}`));
qe.on('failed', ({ jobId, failedReason }) => console.error(`[scrape] failed ${jobId}: ${failedReason}`));