const jwt = require("jsonwebtoken")

const generateTokenAndSetCookie = (userId, role, res) => {
    const token = jwt.sign({userId, role}, process.env.JWT_SECRET,{expiresIn:"7d"})

    res.cookie("token", token,{
        httpOnly:true,
        maxAge: 7*24*60*60*1000,
        sameSite:"lax",
        secure:process.env.NODE_ENV === "production"
    })
}
module.exports = {generateTokenAndSetCookie}