import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "firstname is required"],
      trim: true,
      maxLength: 30
    },
    lastName: {
      type: String,
      required: [true, "lastName is required"],
      trim: true,
      maxLength: 30
    },
    userName: {
      type: String,
      required: [true, "userName is required"],
      unique: true,
      trim: true,
      minLenght: 3,
      maxLength: 30
    },
    email: {
      type: String,
      required: [true, "email is required"],
      unique: true,
    },

    password: {
      type: String,
      required: [true, "password is required"],
      minLength: 8
    },

    balance: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true },
);

const userModel = mongoose.model("Users", userSchema);

export default userModel;
