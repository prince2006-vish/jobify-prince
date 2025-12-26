import { Router } from "express";
import userModel from "../models/user.model.js";
import Enquiry from "../models/enquiry.model.js";
import crypto from "crypto";
import bcrypt from "bcryptjs";
import nodemailer from "nodemailer";
const userRouter = Router();

userRouter.post("/register", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.json({
        message: "please provide username email and password",
        error: true,
        success: false,
      });
    }

    const user = await userModel.findOne({ email: email });

    if (user) {
      return res.json({
        message: "User already exists with this email",
        error: true,
        success: false,
      });
    }

    const newUser = new userModel({
      username,
      email,
      password,
    });

    await newUser.save();

    res.json({
      message: "User registered successfully",
      error: false,
      success: true,
    });
  } catch (error) {
    res.json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
});

userRouter.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        message: "Please provide email and password",
        error: true,
        success: false,
      });
    }

    const user = await userModel.findOne({ email: email });

    if (!user) {
      return res.json({
        message: "User not found with this email",
        error: true,
        success: false,
      });
    }

    const match = user.password === password;
    if (!match) {
      return res.json({
        message: "Incorrect password",
        error: true,
        success: false,
      });
    }
    res.json({
      message: "User logged in successfully",
      error: false,
      success: true,
      user,
    });
  } catch (error) {
    res.json({
      message: error.message || error,
      error: true,
      success: false,
    });
  }
});



const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

userRouter.post("/forgot-password", async (req, res) => {
  try {
    const { email } = req.body;
    const user = await userModel.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    const token = crypto.randomBytes(20).toString("hex");
    user.resetPasswordToken = token;
    user.resetPasswordExpiry = Date.now() + 15 * 60 * 1000;
    await user.save();

    const resetUrl = `http://localhost:8080/reset-password/${token}`;

    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: user.email,
      subject: "Password Reset Link",
      html: `<p>Click here to reset your password:</p><a href="${resetUrl}">${resetUrl}</a>`
    });

    res.json({ message: "Reset link sent" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});


// POST: Save Enquiry
userRouter.post("/enquiry", async (req, res) => {
  try {
    const { name, email, message, number } = req.body;

    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: "All fields required" });
    }

    const newEnquiry = new Enquiry({ name, email, message, number });
    await newEnquiry.save();

    res.json({ success: true, message: "Enquiry saved successfully" });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// GET: Fetch all enquiries
userRouter.get("/enquiries", async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    res.json({ success: true, data: enquiries });
  } catch (error) {
    res.status(500).json({ success: false, message: "Error fetching enquiries" });
  }
});

// DELETE: Remove enquiry by ID
userRouter.delete("/enquiry/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const deletedEnquiry = await Enquiry.findByIdAndDelete(id);

    if (!deletedEnquiry) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found"
      });
    }

    res.json({
      success: true,
      message: "Enquiry deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server error"
    });
  }
});



export default userRouter;
