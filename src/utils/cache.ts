import NodeCache from 'node-cache';
import { Logger } from './logger';

const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number) {
  try {
    cache.set(key, value, ttl);
    Logger.info(`Cache set for key: ${key}`);
  } catch (error) {
    Logger.error(`Failed to set cache: ${error.message}`);
    throw new Error('Cache setting failed');
  }
}

export function getCache(key: string): any {
  try {
    const value = cache.get(key);
    if (!value) {
      Logger.warn(`Cache miss for key: ${key}`);
    }
    return value;
  } catch (error) {
    Logger.error(`Failed to get cache: ${error.message}`);
    throw new Error('Cache retrieval failed');
  }
}
