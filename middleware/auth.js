import jwt from 'jsonwebtoken'


const Auth = async (req, res, next) => {
    try {
        const { token } = req.cookies

        if (!token) {
            return res.status(400).json({ message: "Please login again" })
        }

        const decoded = jwt.verify(token, process.env.SECRET_KEY)

        if (!decoded) {
            return res.status(400).json({ message: "Problem in verifying " })
        }
        console.log("decoded", decoded)
        req.user = decoded
        next()
    } catch (error) {
        console.log(error.message)
        return res.status(400).json({ message: "Error occured" })
    }
}

export default Auth