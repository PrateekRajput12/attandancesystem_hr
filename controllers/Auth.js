import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from '../models/User.js'

export const register = async (req, res) => {
    try {
        const { name, password, email, role } = req.body

        const existingser = await User.findOne({ email })
        if (existingser) {
            return res.status(400).json({ message: "User already exist" })
        }

        const hashedPassword = await bcrypt.hash(password, 10)
        if (!hashedPassword) {
            return res.status(400).json({ message: "Problem in creating user" })
        }

        const user = await User.create({
            email, name, role, password: hashedPassword
        })

        res.status(200).json({
            message: "User signedup successfully",
            user
        })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })

    }
}
export const login = async (req, res) => {
    try {
        const { email, password } = req.body
        if (!email || !password) {
            return res.status(400).json({ message: "Please enter full details " })
        }

        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({ message: "Please signup User does not exists" })
        }

        const comparePassword = await bcrypt.compare(password, user.password)
        if (!comparePassword) {
            return res.status(400).json({ message: "Password doesnot match " })
        }

        const token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET_KEY, {
            expiresIn: "2d"
        })
        // res.cookie("token", token, {
        //     httpOnly: true,        // prevents JS access
        //     secure: false,         // true in production (HTTPS)
        //     sameSite: "lax",       // or "none" with secure:true
        //     maxAge: 24 * 60 * 60 * 1000 // 1 day
        // })

        res.cookie("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "None",
            maxAge: 24 * 60 * 60 * 1000 // 1 day
        });

        res.status(200).json({ message: "User logged in successfully", user })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })

    }
}
