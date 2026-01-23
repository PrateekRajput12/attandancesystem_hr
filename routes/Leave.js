import express from 'express'
import { applyLeave, deleteLeave, getMyLeave, updateLeave } from '../controllers/Leave.js'
import Auth from '../middleware/auth.js'


const router = express.Router()


router.post('/apply', Auth, applyLeave)
router.get("/me", Auth, getMyLeave)
router.put("/:id", Auth, updateLeave)
router.delete("/:id", Auth, deleteLeave)


export default router