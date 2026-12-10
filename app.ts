import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser'
import https from 'https'
import fs from 'fs'
import routes from './routes/index.js'
import usePassport from './config/passport.js'
import errorHandler from './middleware/errorHandler.js'
import 'dotenv/config'
import type { CorsOptions } from 'cors'
import session from 'express-session'
import { redisStore } from './utils/redis.js'
import { requestListener } from './middleware/requestListener.js'
import { authenticateDB } from './models/index.js'

const app = express()
const port = process.env.PORT || 3000
const whiteList = ['https://restaurant-drawer-457aa.web.app', 'https://localhost:5173', 'https://restaurant-drawer-457aa.firebaseapp.com']

const corsOption: CorsOptions = {
  origin: function (origin, callback) {
      if (!origin || whiteList.indexOf(origin) !== -1) {
        callback(null, true)
      } else {
        callback(new Error(`Origin ${origin} is not allowed by CORS policy`))
      }
  },
  credentials: true
}

app.set('trust proxy', 1)
app.use(requestListener)
app.use(
  session({
    secret: process.env.SESSION_SECRET!,
    resave: false,
    saveUninitialized: false,
    name: 'csrf.sid',
    cookie: {
      httpOnly: true,
      secure: true,
      sameSite: 'none',
      maxAge: 15 * 60 * 1000
    },
    store: redisStore,
  })
)
app.use(cookieParser())
app.use(cors(corsOption))
app.use(express.json())
usePassport(app)
app.use(routes)
app.use(errorHandler)

if (process.env.NODE_ENV === 'development') {
  const certOptions = {
    key: fs.readFileSync('./localhost-key.pem'),
    cert: fs.readFileSync('./localhost.pem'),
  }

  https.createServer(certOptions, app).listen(port, async () => {
    await authenticateDB()
    console.log("Server running at https://localhost:3000")
  })
} else {
  app.listen(port, async () => await authenticateDB())
}
