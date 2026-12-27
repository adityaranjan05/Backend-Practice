import mongoose from "mongoose";

const addressSchema = new mongoose.Schema({
  street: {
    type: String,
    required: true,
  },
  city: {
    type: String,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
  postalCode: {
    type: String,
    required: true,
  },
});

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    reguired: true,
    trim: true,
  },
  email: {
    type: String,
    reguired: true,
    unique: true,
    trim: true,
    lowercase: true,
  },
  password: {
    type: String,
    unique: true,
    required: true,
    select: false,
  },
  phoneNumber: {
    type: String,
    reguired: true,
    unique: true,
    minLength: 10,
    maxLength: 10,
  },
  address: [addressSchema],
  wishlist: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
    }
  ]
}, {timestamps: true});

export const User = mongoose.model("User", userSchema);