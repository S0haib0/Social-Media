"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.redisService = exports.RedisService = void 0;
const redis_1 = require("redis");
const env_service_1 = require("../../config/env.service");
const application_exception_1 = require("../exceptions/application.exception");
class RedisService {
    client;
    constructor() {
        this.client = (0, redis_1.createClient)({ url: env_service_1.env.redisURL });
    }
    async redisConnect() {
        try {
            await this.client.connect();
            console.log("redis connected");
        }
        catch (err) {
            console.log(err, "redis connection error");
        }
    }
    createRevokeKey = ({ userId, token }) => {
        return `revokeToken::${userId}::${token}`;
    };
    set = async ({ key, value, ttl, }) => {
        if (typeof value == "object") {
            value = JSON.stringify(value);
        }
        return await this.client.set(key, value, { EX: ttl });
    };
    get = async (key) => {
        let data = await this.client.get(key);
        try {
            if (!data)
                throw new application_exception_1.BadRequestException("No data found");
            data = JSON.parse(data);
        }
        catch (err) { }
        return data;
    };
    ttl = async (key) => {
        return this.client.ttl(key);
    };
    exists = async (key) => {
        return await this.client.exists(key);
    };
    redisDelete = async (key) => {
        return await this.client.del(key);
    };
    mget = async (...keys) => {
        return await this.client.mGet(keys);
    };
    keys = async (prefix) => {
        return await this.client.keys(`${prefix}*`);
    };
}
exports.RedisService = RedisService;
exports.redisService = new RedisService();
