// This file is used to let typescript recognize req.user as AuthUser
import { UUID } from "node:crypto"
import type { AuthUser } from "./user"
import "passport"
import { Logger } from "pino"

declare global {
    namespace Express {
        interface User extends AuthUser {}

        interface Request {
            oauthUser?: GoogleConnectData | FacebookConnectData
            requestId: string
            startTime: number
            userId?: number
            logger?: Logger
        }
    }
}

export {}