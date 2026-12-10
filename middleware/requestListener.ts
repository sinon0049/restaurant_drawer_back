import { randomUUID } from 'node:crypto'
import type { NextFunction, Request, Response } from 'express'
import { logger } from '../utils/logger'

export const requestListener = (req: Request, res: Response, next: NextFunction) => {
    const requestId = randomUUID()
    const startTime = performance.now()
    req.requestId = requestId
    req.startTime = performance.now()

    req.logger = logger.child({
        requestId,
        method: req.method,
        url: req.originalUrl
    })

    req.logger.info('REQUEST_RECEIVED')

    res.on('finish', () => {
        const durationMs = Math.round(performance.now() - startTime)
        if(req.logger) req.logger.info({
            durationMs,
            statusCode: res.statusCode
        },'REQUEST_COMPLETED')
    })

    next()
}