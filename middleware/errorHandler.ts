import type { ErrorRequestHandler } from 'express'
import { logger } from '../utils/logger'

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  const durationMs = performance.now() - req.startTime
  logger.error({
      requestId: req.requestId,
      durationMs,
      err: error
  }, 'REQUEST_FAILED')

  return res.status(500).json({
    status: 'error',
    message: 'Internal server error.',
  })
}

export default errorHandler
