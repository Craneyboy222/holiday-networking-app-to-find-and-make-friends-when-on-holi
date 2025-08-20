import NodeCache from 'node-cache';
const cache = new NodeCache();

export function setCache(key: string, value: any, ttl: number) {
  cache.set(key, value, ttl);
}

export function getCache(key: string) {
  return cache.get(key);
}