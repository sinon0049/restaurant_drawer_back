import { NextFunction, Request, Response } from "express";
import passport from "passport";

const authenticateToken = [
    passport.authenticate('token', { session: false }),
    (req: Request, res: Response, next: NextFunction) => {
        if(req.logger && req.user?.id) {
            req.logger = req.logger.child({
                userId: req.user.id
            })
        }

        next()
    }
]

export default authenticateToken