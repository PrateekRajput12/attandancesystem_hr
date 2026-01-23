import express from 'express'
import { login, register } from '../controllers/Auth.js'
import Auth from '../middleware/auth.js'

const router = express.Router()

router.post("/signup", register)
router.post("/login", login)
router.post("/logout", Auth, (req, res) => {
    res.clearCookie("token", {
        httpOnly: true,
        sameSite: "strict"
    });
    res.status(200).json({ message: "Logged out successfully" });
});


export default router