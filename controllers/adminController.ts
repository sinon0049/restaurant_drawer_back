import { Request, Response } from "express";
import { rootLogger } from "../utils/rootLogger";
import { getLogger } from "../utils/loggerStorage";

const validLevel = ['trace', 'debug', 'info', 'warn', 'error', 'fatal']

export const adminController = {
    updateLevel: (req: Request, res: Response) => {
        const { level } = req.body
        const logger = getLogger()

        if(!validLevel.includes(level)) {
            if(logger) {
                logger.error('INVALID_LOG_LEVEL')
            }
            res.status(400).json({
                status: 'error',
                message: 'Invalid level.'
            })
            return
        }

        rootLogger.level = level
        if(logger) {
            logger.info('LOG_LEVEL_CHANGE')
        }
        res.status(200).json({
            status: 'success',
            level
        })
    }
}