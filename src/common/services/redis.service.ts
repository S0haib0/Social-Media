import { createClient, RedisClientType } from "redis";
import { env } from "../../config/env.service";
import { BadRequestException } from "../exceptions/application.exception";

export class RedisService {
  private client: RedisClientType;
  constructor() {
    this.client = createClient({ url: env.redisURL });
  }

  async redisConnect() {
    try {
      await this.client.connect();
      console.log("redis connected");
    } catch (err) {
      console.log(err, "redis connection error");
    }
  }
  createRevokeKey = ({ userId, token }: { userId: string; token: string }) => {
    return `revokeToken::${userId}::${token}`;
  };

  set = async ({
    key,
    value,
    ttl,
  }: {
    key: string;
    value: any;
    ttl: number;
  }): Promise<string | null> => {
    if (typeof value == "object") {
      value = JSON.stringify(value);
    }
    return await this.client.set(key, value, { EX: ttl });
  };
  get = async (key: string): Promise<string | null> => {
    let data = await this.client.get(key);
    try {
      if (!data) throw new BadRequestException("No data found");
      data = JSON.parse(data);
    } catch (err) {}
    return data;
  };

  ttl = async (key: string): Promise<number> => {
    return this.client.ttl(key);
  };
  exists = async (key: string): Promise<number> => {
    return await this.client.exists(key);
  };
  redisDelete = async (key: string): Promise<number> => {
    return await this.client.del(key);
  };
  mget = async (...keys: string[]): Promise<(string | null)[]> => {
    return await this.client.mGet(keys);
  };
  keys = async (prefix: string): Promise<string[]> => {
    return await this.client.keys(`${prefix}*`);
  };
}

export const redisService = new RedisService();
