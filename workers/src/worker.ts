import 'dotenv/config';
import { Worker, QueueEvents } from 'bullmq';
import { createRedis } from '@integracion/services';

import { scrapeFutbolAragon } from './jobs/scrapeFutbolAragon.js';
import { logger } from '../../services/src/logger.js';

const connection = createRedis();

new Worker('scrape.futbolaragon', async job => {
  if (job.name === 'scrape') {
    const { temporada, categoria, jornada } = job.data;
    return await scrapeFutbolAragon({ temporada, categoria, jornada });
  }
}, { connection });

const qe = new QueueEvents('scrape.futbolaragon', { connection });
qe.on('completed', ({ jobId }) => logger.info(`[scrape] completed ${jobId}`));
qe.on('failed', ({ jobId, failedReason }) => logger.error({failedReason,jobId: jobId},'Error al procesar job'));