import { NextFunction, Request, Response } from "express";

export const authenticateAdmin = (req: Request, res: Response, next: NextFunction) => {
    const { authorization } = req.headers
    const token = authorization?.startsWith('Bearer ') ? authorization.slice(7) : undefined

    if(token !== process.env.ADMIN_TOKEN) {
        res.status(401).json({
            status: 'error',
            message: 'Invalid admin'
        })

        return
    }

    next()
}