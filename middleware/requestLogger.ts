import { randomUUID } from 'node:crypto'
import type { NextFunction, Request, Response } from 'express'
import { logger } from '../utils/logger'
import { loggerStorage, getLogger } from '../utils/loggerStorage'

export const requestLogger = (req: Request, res: Response, next: NextFunction) => {
    const requestId = randomUUID()
    const startTime = performance.now()

    const childLogger = logger.child({
        requestId,
        method: req.method,
        url: req.originalUrl
    })

    loggerStorage.run({ logger: childLogger }, () => {
        res.on('finish', () => {
            const durationMs = Math.round(performance.now() - startTime)
            getLogger()?.info({
                durationMs,
                statusCode: res.statusCode
            },'REQUEST_COMPLETED')
        })

        next()
    })
}