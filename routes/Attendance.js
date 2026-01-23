import express from 'express'
import { getMyAttendace, markAttendance } from '../controllers/Attendance.js'
import Auth from '../middleware/auth.js'

const router = express.Router()

router.post("/mark", Auth, markAttendance)
router.get("/my", Auth, getMyAttendace)

export default router