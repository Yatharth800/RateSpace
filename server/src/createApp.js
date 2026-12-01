import cors from 'cors'
import express from 'express'
import { getEnv } from './config/env.js'
import { errorHandler, HttpError, notFoundHandler } from './middleware/errors.js'
import { healthRouter } from './routes/health.js'

export function createApp(expressFactory = express) {
  const env = getEnv()
  const app = expressFactory()

  app.disable('x-powered-by')
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || env.clientOrigins.includes(origin)) return callback(null, true)
        return callback(new HttpError(403, 'Origin is not allowed by CORS'))
      },
    }),
  )
  app.use(expressFactory.json({ limit: '1mb' }))
  app.use('/api/v1/health', healthRouter)
  app.use(notFoundHandler)
  app.use(errorHandler)

  return app
}
