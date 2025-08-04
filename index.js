const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");

require("dotenv").config();

const { db_connect } = require("./db_connect/db_connect");
const authRoutes = require("./routes/authRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applyJobRoutes = require("./routes/applyJobRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(
  cors({
    origin: process.env.BASE_URL, // your React app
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

db_connect().then(() => {
  app.listen(PORT, () => {
    console.log(`YOur server is running at : ${PORT}`);
  });
});
