import {Redis} from '@upstash/redis';

// Visit storage backed by Upstash Redis (the store Vercel provisions).
// Only city, region, country and a timestamp are kept. IP addresses are never stored.
export type Visit = {city: string; region: string; country: string; at: string};

const KEY = 'pageviews';
const MAX_VISITS = 10000;

let client: Redis | null | undefined;

function getRedis(): Redis | null {
 if (client !== undefined) return client;
 const url = process.env.UPSTASH_REDIS_REST_URL ?? process.env.KV_REST_API_URL;
 const token = process.env.UPSTASH_REDIS_REST_TOKEN ?? process.env.KV_REST_API_TOKEN;
 client = url && token ? new Redis({url, token}) : null;
 return client;
}

// Returns false when no store is configured, so tracking fails quietly.
export async function recordVisit(visit: Visit): Promise<boolean> {
 const redis = getRedis();
 if (!redis) return false;
 await redis.lpush(KEY, JSON.stringify(visit));
 await redis.ltrim(KEY, 0, MAX_VISITS - 1);
 return true;
}

// Newest first. Returns null when no store is configured.
export async function readVisits(): Promise<Visit[] | null> {
 const redis = getRedis();
 if (!redis) return null;
 const items = await redis.lrange<string | Visit>(KEY, 0, MAX_VISITS - 1);
 return items.map(item => (typeof item === 'string' ? JSON.parse(item) : item) as Visit);
}
