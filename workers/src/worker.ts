import 'dotenv/config';
import { Worker, QueueEvents } from 'bullmq';
import { createRedis } from '@integracion/services';

import { scrapeFutbolAragon } from './jobs/scrapeFutbolAragon.js';

const connection = createRedis();

new Worker('scrape.futbolaragon', async job => {
  if (job.name === 'scrape') {
    const { temporada, categoria, jornada } = job.data;
    return await scrapeFutbolAragon({ temporada, categoria, jornada });
  }
}, { connection });

const qe = new QueueEvents('scrape.futbolaragon', { connection });
qe.on('completed', ({ jobId }) => console.log(`[scrape] completed ${jobId}`));
qe.on('failed', ({ jobId, failedReason }) => console.error(`[scrape] failed ${jobId}: ${failedReason}`));