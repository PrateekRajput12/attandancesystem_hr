import bcrypt from 'bcryptjs'
import User from '../models/User.js'

const seedAdmin = async () => {
    try {
        const adminEmail = "admin@hr.com"

        const adminExists = await User.findOne({ email: adminEmail })

        if (adminExists) {
            console.log("Admin already exists")
            return
        }
        const hashedPassword = await bcrypt.hash("Admin@123", 10)
        await User.create({
            name: "HR Admin",
            email: adminEmail,
            password: hashedPassword,
            role: "admin",
            leaveBalance: 0
        })
        console.log("Admin user created")

    } catch (error) {
        console.log(error.message)
    }
}

export default seedAdmin