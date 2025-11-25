import express, { Request, Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import dotenv from 'dotenv'

// Load Environmental Variables
dotenv.config()

const app = express()
const PORT = process.env.PORT || 3000

// --- Middlewares ---
app.use(express.json()) // Parse JSON bodies
app.use(express.urlencoded({ extended: true })) // Parse URL-encoded bodies
app.use(cors()) // Enable CORS
app.use(helmet()) // Security Headers
app.use(morgan('dev')) // Request Logging

// --- Basic Test Route ---
app.get('/', (req: Request, res: Response) => {
  res.json({
    message: 'Welcome to the Express + TypeScript + ESM Server!',
    status: 'success'
  })
})

// --- Start Server ---
app.listen(PORT, () => {
  console.log(`🚀 Server is running on port ${PORT}`)
})
