import Redis from 'ioredis';

const redisUrl = process.env.REDIS_URL ?? 'redis://127.0.0.1:6379';

export function createRedis() {
  return new Redis(redisUrl, {
    // Requisito de BullMQ:
    maxRetriesPerRequest: null, // 👈 obligatorio
    // Opcionales recomendados:
    enableReadyCheck: true,
    // Backoff de reconexión (opcional):
    retryStrategy: (times) => Math.min(times * 500, 5000),
    // keepAlive: 1_00000, // si quieres mantener sockets más tiempo
  });
}
