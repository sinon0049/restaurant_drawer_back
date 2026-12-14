import { AsyncLocalStorage } from "node:async_hooks";
import { Logger } from "pino";

interface LoggerContext {
    logger: Logger
}

export const loggerStorage = new AsyncLocalStorage<LoggerContext>()
export const getLogger = () => loggerStorage.getStore()?.logger