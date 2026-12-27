import userModel from "../models/user.model.js";
import Account from "../models/wallet.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

async function registerController(req, res) {
    try {
        const { firstName, lastName, userName, email, password } = req.body;

        if (!firstName || !lastName || !userName || !email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const isUserAlreadyExists = await userModel.findOne({
            $or: [{ userName }, { email }]
        });

        if (isUserAlreadyExists) {
            const duplicateField = isUserAlreadyExists.email === email ? "email" : "username";
            return res.status(409).json({
                message: `User exists with the same ${duplicateField}`
            });
        }
       
        const hashedPassword = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            firstName,
            lastName,
            userName,
            email,
            password: hashedPassword
        });

        const userId = user._id;


        await Account.create({
            userId,
            balance: 1 + Math.random()*10000
        })

        const token = jwt.sign(
            {userId: user._id},
            process.env.JWT_SECRET,
            {expiresIn: "7d"}
        );

        return res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            message: "Failed to register user"
        });
    }
}

async function loginController(req, res) {
    try {
        const { userName, email, password } = req.body;

        if ((!userName && !email) || !password) {
            return res.status(400).json({
                message: "Username or email and password are required"
            });
        }

        const identityConditions = [];

        if (userName) identityConditions.push({ userName });
        if (email) identityConditions.push({ email });

        const user = await userModel.findOne({
            $or: identityConditions
        });

        if (!user || !(await bcrypt.compare(password, user.password))) {
            return res.status(401).json({
                message: "Invalid username/email or password"
            });
        }

        // Generate JWT
        const token = jwt.sign(
            { userId: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                email: user.email
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            message: "Failed to log in"
        });
    }
}

async function updateController(req, res) {
    try {
        const userId = req.userId ;
        if (!userId) {
            return res.status(401).json({ message: "Authentication required" });
        }

        const { firstName, lastName, password } = req.body;
        const updates = {};

        if (firstName !== undefined) {
            if (typeof firstName !== "string" || !firstName.trim()) {
                return res.status(400).json({ message: "First name cannot be empty" });
            }
            updates.firstName = firstName.trim();
        }
        if (lastName !== undefined) {
            if (typeof lastName !== "string" || !lastName.trim()) {
                return res.status(400).json({ message: "Last name cannot be empty" });
            }
            updates.lastName = lastName.trim();
        }
        if (password !== undefined) {
            if (typeof password !== "string" || !password) {
                return res.status(400).json({ message: "Password cannot be empty" });
            }
            updates.password = await bcrypt.hash(password, 10);
        }

        if (Object.keys(updates).length === 0) {
            return res.status(400).json({
                message: "Provide firstName, lastName, or password to update"
            });
        }

        const user = await userModel.findByIdAndUpdate(
            userId,
            { $set: updates },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        return res.status(200).json({
            message: "Profile updated successfully",
            user: {
                id: user._id,
                firstName: user.firstName,
                lastName: user.lastName,
                userName: user.userName,
                email: user.email
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Failed to update profile" });
    }
}

export {registerController, loginController, updateController};