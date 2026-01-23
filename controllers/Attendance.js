import Attendance from "../models/Attendance.js";


export const markAttendance = async (req, res) => {
    try {
        const { status } = req.body

        const today = new Date()
        today.setHours(0, 0, 0, 0)

        // prevent future attendance

        if (new Date() > new Date(today.getTime() + 864000000)) {
            return res.status(400).json({ message: "Cannot mark future attendance" });
        }
        const attendance = await Attendance.create({
            status,
            userId: req.user.id,
            date: today
        })

        res.status(200).json({ message: "Attendance marked", attendance })


    }
    catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}

export const getMyAttendace = async (req, res) => {
    try {
        const records = await Attendance.find({ userId: req.user.id }).sort({
            date: -1
        })
        res.status(200).json({ message: "Attendance fetched", records })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })

    }
}