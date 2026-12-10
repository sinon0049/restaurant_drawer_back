import { RedisStore } from "connect-redis";
import { createClient } from "redis";
import { logger } from "./logger";

const redisClient = createClient({ url: process.env.REDIS_URL ?? '' });
redisClient.on("error", (err) => console.error("Redis error", err));
redisClient.connect().catch(console.error);

const redisStore = new RedisStore({ client: redisClient, prefix: "restaurant-drawer:" })

let connectStart = 0

redisClient.on('connect', () => {
    connectStart = performance.now()
    logger.info("REDIS_CONNECTING");
});

redisClient.on('ready', () => {
    const durationMs = Math.round(performance.now() - connectStart)
    logger.info({
        durationMs
    }, "REDIS_READY");
});

redisClient.on('error', (err) => {
    logger.error({ err }, "REDIS_ERROR");
});

export { redisStore }