const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      match: [/^[A-Za-z\s]+$/, "First Name should contain only alphabets"]
    },

    lastName: {
      type: String,
      required: true,
      match: [/^[A-Za-z\s]+$/, "Last Name should contain only alphabets"]
    },

    mobile: {
      type: String,
      required: true,
      match: /^[0-9]{10}$/
    },

    email: {
      type: String,
      required: true,
      match: /^\S+@\S+\.\S+$/
    },

    address: {
      street: {
        type: String,
        required: true
      },

      city: {
        type: String,
        required: true,
        match: [/^[A-Za-z\s]+$/, "City should contain only alphabets"]
      },

      state: {
        type: String,
        required: true,
        match: [/^[A-Za-z\s]+$/, "State should contain only alphabets"]
      },

      country: {
        type: String,
        required: true,
        match: [/^[A-Za-z\s]+$/, "Country should contain only alphabets"]
      }
    },

    loginId: {
      type: String,
      required: true,
      match: /^[A-Za-z0-9]{8}$/
    },

    password: {
      type: String,
      required: true,
      match: /^(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_]).{6,}$/
    }

  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("User", userSchema);