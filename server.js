import express from 'express'
import { configDotenv } from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import cookieParser from 'cookie-parser'
import authRouter from './routes/Auth.js'
configDotenv()
const app = express()

app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


// routes

app.use("/api", authRouter)

connectDB()
app.listen(process.env.PORT, () => {
    console.log("Running on port " + process.env.PORT)
})