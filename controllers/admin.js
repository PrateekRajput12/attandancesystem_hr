import Attendance from "../models/Attendance.js"
import Leave from "../models/Leave.js"
import User from "../models/User.js"



export const getAllUsers = async (req, res) => {
    try {
        const users = await User.find().select("-password")
        res.status(200).json({ message: "Fetched Users", users })
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}

export const getAllLeaves = async (req, res) => {
    try {
        const leaves = await Leave.find().populate("userId", "name email")
        res.status(200).json({ message: "Fetched Leaves", leaves })

    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}

export const updateLeaveStatus = async (req, res) => {
    try {
        const { status } = req.body
        if (!["Approved", "Rejected"].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        const leave = await Leave.findById(req.params.id)

        // prevent doubnle approval

        if (leave.status !== "Pending") {
            return res.status(400).json({ message: "Leave already processed" });
        }

        leave.status = status
        await leave.save()

        //  deduct leave balance only if approved

        if (status === "Approved") {
            const user = await User.findById(leave.userId)
            user.leaveBalance -= leave.totalDays;
            await user.save()
        }

        res.status(200).json({
            message: "Leave status updated",
            leave
        })
    } catch (error) {

        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}





// get all attendance

// export const getAllAttendance = async (req, res) => {
//     try {
//         const { page = 1, limit = 5, name, date } = req.query;

//         let filter = {};

//         // DATE FILTER (FIXES DATE BUG)
//         if (date) {
//             const start = new Date(date);
//             start.setHours(0, 0, 0, 0);

//             const end = new Date(date);
//             end.setHours(23, 59, 59, 999);

//             filter.date = { $gte: start, $lte: end };
//         }

//         const records = await Attendance.find(filter)
//             .populate("userId", "name email")
//             .sort({ date: -1 })
//             .skip((page - 1) * limit)
//             .limit(Number(limit));

//         const total = await Attendance.countDocuments(filter);

//         res.status(200).json({
//             records,
//             totalPages: Math.ceil(total / limit),
//             currentPage: Number(page)
//         });
//     } catch (err) {
//         res.status(500).json({ message: "Attendance fetch failed" });
//     }
// };

export const getAllAttendance = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 5,
            name,
            date,
            month
        } = req.query;

        let filter = {};

        // DATE FILTER (single day)
        if (date) {
            const start = new Date(date);
            start.setHours(0, 0, 0, 0);

            const end = new Date(date);
            end.setHours(23, 59, 59, 999);

            filter.date = { $gte: start, $lte: end };
        }

        // MONTH FILTER
        if (month) {
            const start = new Date(`${month}-01`);
            const end = new Date(start);
            end.setMonth(end.getMonth() + 1);

            filter.date = { $gte: start, $lt: end };
        }

        const records = await Attendance.find(filter)
            .populate("userId", "name email")
            .sort({ date: -1 })
            .skip((page - 1) * limit)
            .limit(Number(limit));

        const total = await Attendance.countDocuments(filter);

        res.status(200).json({
            records,
            totalPages: Math.ceil(total / limit),
            currentPage: Number(page)
        });
    } catch (err) {
        res.status(500).json({ message: "Attendance fetch failed" });
    }
};


export const monthlyAttendanceReport = async (req, res) => {
    const { month } = req.query;

    const start = new Date(`${month}-01`);
    const end = new Date(start);
    end.setMonth(end.getMonth() + 1);

    const records = await Attendance.find({
        date: { $gte: start, $lt: end }
    });

    const present = records.filter(r => r.status === "Present").length;

    res.json({
        totalDays: records.length,
        presentDays: present,
        absentDays: records.length - present
    });
};
