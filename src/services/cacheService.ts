import Redis from 'ioredis';

export class CacheService {
  private redisClient = new Redis();

  async setCache(key: string, value: any, ttl: number) {
    try {
      await this.redisClient.set(key, JSON.stringify(value), 'EX', ttl);
    } catch (error) {
      console.error('Error setting cache:', error);
    }
  }

  async getCache(key: string) {
    try {
      const data = await this.redisClient.get(key);
      if (data) {
        return JSON.parse(data);
      }
      return null;
    } catch (error) {
      console.error('Error getting cache:', error);
      return null;
    }
  }
}