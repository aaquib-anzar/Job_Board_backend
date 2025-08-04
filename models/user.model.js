const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
    },
    password: {
      type: String,
      required: true
    },
    role: {
      type: String,
      enum: ["applicant", "employer"],
      default: "applicant",
    },
    googleId:{
      type:String,
      unique:true,
      sparse:true
    }
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
module.exports = User
