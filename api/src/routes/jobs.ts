import { Queue } from 'bullmq';
import { Router } from 'express';
import { createRedis } from '@integracion/services';

const router = Router();
const connection =  createRedis();
const scrapeQueue = new Queue('scrape.futbolaragon', { connection });

router.post('/run', async (req, res) => {
  const { temporada, categoria, jornada } = req.body ?? {};
  const job = await scrapeQueue.add('scrape', { temporada, categoria, jornada });
  res.json({ enqueued: true, jobId: job.id });
});

router.get('/status', async (_req, res) => {
  const counts = await scrapeQueue.getJobCounts();
  res.json(counts);
});

export const jobsRouter = router;