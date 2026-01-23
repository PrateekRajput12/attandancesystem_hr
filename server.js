import express from 'express'
import { configDotenv } from 'dotenv'
import cors from 'cors'
import connectDB from './config/db.js'
import cookieParser from 'cookie-parser'
import authRouter from './routes/Auth.js'
import leaveRouter from './routes/Leave.js'
import attendanceRoute from './routes/Attendance.js'
import adminRoute from './routes/admin.js'

import seedAdmin from './config/seedAdmin.js'
configDotenv()
const app = express()

app.use(cors({
    origin: ["http://localhost:5173", "https://hr-eta-two.vercel.app"],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


// routes

app.use("/api/auth", authRouter)
app.use("/api/leave", leaveRouter)
app.use('/api/attendance', attendanceRoute)
app.use("/api/admin", adminRoute)
connectDB().then(seedAdmin)
app.listen(process.env.PORT, () => {
    console.log("Running on port " + process.env.PORT)
})