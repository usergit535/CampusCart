import { rateLimit } from 'express-rate-limit';
import RedisStore from 'rate-limit-redis';
import redis from './clients/redis.js';
import Boom from 'boom';

const limiter = rateLimit({
  store: new RedisStore({
    sendCommand: (...args) => redis.call(...args),
    resetExpiryOnChange: true,
    expiry: 30,
  }),
  max: 1000,
  handler: (req, res, next) => {
    next(Boom.tooManyRequests());
  },
});

export default limiter;