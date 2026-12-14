import type { ErrorRequestHandler } from 'express'
import { getLogger } from '../utils/loggerStorage'

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  const durationMs = performance.now() - req.startTime

  const logger = getLogger()

  if(logger !== undefined) {
    logger.error({
        durationMs,
        err: error
    }, 'REQUEST_FAILED')
  }
  
  return res.status(500).json({
    status: 'error',
    message: 'Internal server error.',
  })
}

export default errorHandler
