import Redis from 'ioredis';

const redis = new Redis(process.env.REDIS_URL, {
  tls: {
    rejectUnauthorized: false
  }
});

redis.on('error', (err) => console.log('Redis error:', err));
redis.on('connect', () => console.log('✅ Redis Connected!'));

export default redis;