import { IoEarSharp } from "react-icons/io5"
import Leave from "../models/Leave.js"

export const applyLeave = async (req, res) => {
    try {
        const { type, startDate, endDate, reason } = req.body

        if (!startDate || !endDate || !type || !reason) {
            return res.status(400).json({ message: "Enter full details of leave" })
        }

        const start = new Date(startDate)
        const end = new Date(endDate)

        if (end < start) {
            return res.status.json({ message: "Invalid date range" })
        }


        const totalDays = Math.ceil((end - start) / (1000 * 60 * 60 * 24)) + 1
        const leave = await Leave.create({
            userId: req.user.id,
            type, startDate, endDate, reason, totalDays
        })


        res.status(200).json({ message: "Leave created", leave })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}


export const getMyLeave = async (req, res) => {
    try {
        const leaves = await Leave.find({ userId: req.user.id }).sort({
            appliedAt: -1
        })

        res.status(200).json({ message: "Leaves fetched", leaves })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}


export const updateLeave = async (req, res) => {
    try {
        const leave = await Leave.findById(req.params.id)

        if (!leave) {
            return res.status(400).json({ message: "leave not found" })
        }

        if (leave.status !== "Pending") {
            return res.status(403).json({ message: "Cannot edit approved/rejected leave" })
        }

        if (leave.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        Object.assign(leave, req.body)

        await leave.save()

        res.status(200).json({ message: "Leave updated", leave })


    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}

export const deleteLeave = async (req, res) => {
    try {
        const id = req.params.id

        const leave = await Leave.findById(id)
        if (!leave) {
            return res.status(404).json({ message: "Leave not found" });
        }
        if (leave.status !== "Pending") {
            return res.status(403).json({ message: "Cannot delete approved/rejected leave" });
        }

        if (leave.userId.toString() !== req.user.id) {
            return res.status(403).json({ message: "Unauthorized" });
        }

        await leave.deleteOne()
        res.status(200).json({ message: "leave deleted", leave })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}
