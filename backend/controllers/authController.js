import db from "../config/db.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";


export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        //check whether email and password are provided
        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required"
            });
        }

        //find admin using email
        const [admin] = await db.query("select * from admin_users where email = ?", [email]);

        //check whether admin exists 
        if (admin.length === 0) {
            return res.status(400).json({
                message: "Invalid email or password"
            });
        }

        // Compare entered password with stored hash
        const isPasswordValid = await bcrypt.compare(
            password,
            admin[0].password_hash
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: admin[0].id },
            process.env.JWT_SECRET,
            { expiresIn: process.env.JWT_EXPIRES_IN }
        );

        //store jwt in httponly cookie
        res.cookie("stockflow_token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            maxAge: 24 * 60 * 60 * 1000,
            path: "/",
        });


        // Login successful
        res.status(200).json({
            message: "Login successful",
            admin: {
                id: admin[0].id,
                full_name: admin[0].full_name,
                email: admin[0].email
            }
        });
    } catch (error) {
        console.error("Login error:", error.message);

        res.status(500).json({
            message: "Internal server error"
        });
    }
}

// Check whether admin is logged in
export const getMe = async (req, res) => {
    try {
        const [admin] = await db.query(
            `SELECT id, full_name, email
             FROM admin_users
             WHERE id = ?`,
            [req.admin.id]
        );

        if (admin.length === 0) {
            return res.status(401).json({
                message: "Admin account not found",
            });
        }

        return res.status(200).json({
            admin: admin[0],
        });

    } catch (error) {
        console.error("Get admin error:", error);

        return res.status(500).json({
            message: "Internal server error",
        });
    }
};


// Logout admin
export const logout = (req, res) => {
    res.clearCookie("stockflow_token", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
    });

    return res.status(200).json({
        message: "Logout successful",
    });
};