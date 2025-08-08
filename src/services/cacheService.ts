import Redis from 'ioredis';

class CacheService {
  private redisClient: Redis.Redis;

  constructor() {
    this.redisClient = new Redis();
  }

  async setCache(key: string, value: string, ttl: number) {
    try {
      await this.redisClient.set(key, value, 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  async getCache(key: string): Promise<string | null> {
    try {
      return await this.redisClient.get(key);
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}

export default new CacheService();