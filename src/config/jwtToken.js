const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("./config");

const generateTokenAndSetCookie = (userId, role, res) => {
  const token = jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: "7d" });

  res.cookie("token", token, {
    httpOnly: true,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    sameSite: process.env.NODE_ENV === "production" ? "none" : "lax",
    secure: process.env.NODE_ENV === "production",
  });

  return token;
};

const verifyToken = (token) => {
  if (!token) {
    throw new Error("No token provided");
  }
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    return decoded;
  } catch (error) {
    throw new Error("Invalid or expired token");
  }
};

module.exports = { generateTokenAndSetCookie, verifyToken };