import mongoose, { Schema } from "mongoose";

const userSchema = new Schema(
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
      required: [true, "Password is required"],
    },
    phone: {
      type: String,
      required: [true, "Phone is required"],
    },
    age: {
      type: Number,
      required: [true, "Age is required"],
      min: 18,
      max: 60,
    },
  },
  {
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  },
);



export const UserModel = mongoose.model("User", userSchema);
