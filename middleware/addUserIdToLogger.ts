import { NextFunction, Request, Response } from "express";
import { loggerStorage } from "../utils/loggerStorage";

export const addUserIdToLogger = (req: Request, res: Response, next: NextFunction) => {
    const context = loggerStorage.getStore()

    if(context && req.user) {
        context.logger = context.logger.child({
            userId: req.user.id
        })
    }

    next()
}