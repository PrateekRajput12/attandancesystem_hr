import express from 'express'
import Auth from '../middleware/auth.js'
import { role } from '../middleware/role.js'
import { getAllAttendance, getAllLeaves, getAllUsers, monthlyAttendanceReport, updateLeaveStatus } from '../controllers/admin.js'

const router = express.Router()


router.get("/users", Auth, role("admin"), getAllUsers)
router.get("/leaves", Auth, role("admin"), getAllLeaves)
router.put("/leaves/:id", Auth, role("admin"), updateLeaveStatus);
router.get("/attendance", Auth, role("admin"), getAllAttendance);
router.get(
    "/attendance/report",
    Auth,
    role("admin"),
    monthlyAttendanceReport
);


export default router