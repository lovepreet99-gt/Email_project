import User from '../models/usermodel.js';
import bcrypt from 'bcrypt.js';
import jwt from 'jsonwebtoken';
import { sendEmail } from '../utils/emailService.js';

export const registerUser = async (req, res) => {
    try {
        const {name, email, password} = req.body;
        const existing = await User.findOne({email});
        if (existing) return res.status(400).json({message: "User already exists"});

        const hashed = await bcrypt.hash(password, 10);
        const user = await User.create({name, email, password: hashed});

        const html= `
        <h1>Welcome ${name}!</h1>
        <p>Thank you for registering.</p>
        `;
        await sendEmail(email, "Welcome to Our app", html);

        res.status(201).json({message: "User registered and email sent", user});
    } catch (error) {
        res.status(500).json({message: "Server error", error: error.message});
    }
};


//forget password

export const forgetPassword = async (req, res) => {

         const {email} = req.body;
         const user = await User.findOne({email});
         if (!user) return res.status(404).json({message: "User not found"});

         const token = jwt.sign({id: user_id}, process.env.JWT_SECRET, {expiresIn: '15m'});

         user.resetToken = token;
         await user.save();

         const resetLink = `http://localhost:3000/api/user/reset-password/${token}`;
            const html = `
            <p>Hello ${user.name},</p>
            <p>Click the link below to reset your password:</p>
            <a href="${resetLink}">Reset Password</a>
            `;

            await sendEmail(email, "Password Reset Request", html);
            res.status(200).json({message: "Password reset email sent"});

    };

    //reset password

    export const resetPassword = async (req, res) => {

    }