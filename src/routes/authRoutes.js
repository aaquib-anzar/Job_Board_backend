const {
  registerUser,
  loginUser,
  logutUser,
  profile,
  forgotPassword,
  resetPassword,
  updateProfile,
  googleLogin
} = require("../controllers/authController");
const express = require("express");
const authMiddleware = require("../middlewares/authMiddleware");

const router = express.Router();

router.get("/profile", authMiddleware, profile); //done
router.get("/logout", logutUser); //done
router.post("/register", registerUser); //done
router.post("/signin", loginUser); //done
router.post("/google-login",googleLogin)//done
router.post("/forgot-password", forgotPassword);
router.post("/reset-password/:token", resetPassword);
router.put("/update-profile", authMiddleware, updateProfile);

module.exports = router;
