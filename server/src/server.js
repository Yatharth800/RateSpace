
import 'dotenv/config'
import express from 'express'
import { createApp } from './createApp.js'
import { getEnv } from './config/env.js'

const { port } = getEnv()
const app = createApp(express)

export default app

// Vercel invokes the exported app as a function; local development still listens on PORT.
if (process.env.VERCEL !== '1') {
  app.listen(port, () => {
    console.log(`RateSpace server running on port ${port}`)
  })
}
