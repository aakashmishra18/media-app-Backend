const db = require("../config/db");

const bcrypt = require("bcrypt");

const jwt = require("jsonwebtoken");

const register = async (req, res) => {

    try {

        const {
            name,
            email,
            password
        } = req.body;

        if (
            !name ||
            !email ||
            !password
        ) {
            return res.status(400).json({
                message: "All fields required"
            });
        }

        const [existingUser] =
        await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (existingUser.length > 0) {

            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashedPassword =
        await bcrypt.hash(password, 10);

        await db.query(
            `
            INSERT INTO users
            (
                name,
                email,
                password
            )
            VALUES
            (
                ?,
                ?,
                ?
            )
            `,
            [
                name,
                email,
                hashedPassword
            ]
        );

        res.status(201).json({
            message:
            "User registered successfully"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
            "Internal server error"
        });
    }
};

const login = async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        const [users] =
        await db.query(
            "SELECT * FROM users WHERE email = ?",
            [email]
        );

        if (users.length === 0) {

            return res.status(400).json({
                message:
                "Invalid credentials"
            });
        }

        const user =
        users[0];

        const isMatch =
        await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {

            return res.status(400).json({
                message:
                "Invalid credentials"
            });
        }

        const token =
        jwt.sign(
            {
                id: user.id
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        res.cookie(
            "token",
            token,
            {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
                maxAge:
                7 * 24 * 60 * 60 * 1000
            }
        );

        res.json({
            message:
            "Login successful"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
            "Internal server error"
        });
    }
};

const logout = async (req, res) => {

    try {

        res.clearCookie("token");

        res.json({
            message:
            "Logout successful"
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            message:
            "Internal server error"
        });
    }
};

module.exports = {
    register,
    login,
    logout
};