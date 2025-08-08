import Redis from 'ioredis';

const redis = new Redis();

export const cacheSet = async (key: string, value: string, expiry: number) => {
  await redis.set(key, value, 'EX', expiry);
};

export const cacheGet = async (key: string) => {
  return await redis.get(key);
};

export const cacheMiddleware = async (req, res, next) => {
  const key = req.originalUrl || req.url;
  const cachedResponse = await cacheGet(key);
  if (cachedResponse) {
    return res.send(JSON.parse(cachedResponse));
  }
  res.sendResponse = res.send;
  res.send = (body) => {
    cacheSet(key, JSON.stringify(body), 3600);
    res.sendResponse(body);
  };
  next();
};