const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applyJobRoutes = require("./routes/applyJobRoutes");
const {BASE_URL} = require("./config/config")
const app = express();

app.use(
  cors({
    origin: BASE_URL, // your React app
    credentials: true,
  })
);
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.json());
app.use("/uploads", express.static("uploads"));
app.use("/auth", authRoutes);
app.use("/job", jobRoutes);
app.use("/applyjob", applyJobRoutes);

module.exports = app