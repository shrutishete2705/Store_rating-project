const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const signup = async (req, res) => {

    const { name, email, password, address } = req.body;

    // ================= VALIDATIONS =================

    // Name Validation
    if (name.length < 20 || name.length > 60) {

        return res.status(400).json({
            message: "Name must be between 20 and 60 characters"
        });

    }

    // Email Validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {

        return res.status(400).json({
            message: "Invalid Email"
        });

    }

    // Password Validation
    const passwordRegex =
        /^(?=.*[A-Z])(?=.*[!@#$%^&*(),.?":{}|<>]).{8,16}$/;

    if (!passwordRegex.test(password)) {

        return res.status(400).json({
            message: "Password must contain 8-16 characters, one uppercase letter and one special character"
        });

    }

    // Address Validation
    if (address.length > 400) {

        return res.status(400).json({
            message: "Address cannot exceed 400 characters"
        });

    }

    // ===============================================

    try {

        const checkQuery = "SELECT * FROM users WHERE email = ?";

        db.query(checkQuery, [email], async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length > 0) {

                return res.status(400).json({
                    message: "Email already exists"
                });

            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const insertQuery = `
                INSERT INTO users(name,email,password,address,role)
                VALUES(?,?,?,?,?)
            `;

            db.query(

                insertQuery,

                [name, email, hashedPassword, address, "USER"],

                (err) => {

                    if (err) {

                        return res.status(500).json(err);

                    }

                    res.status(201).json({

                        message: "Registration Successful"

                    });

                }

            );

        });

    }

    catch (error) {

        res.status(500).json(error);

    }

};

// ================= LOGIN =================

const login = (req, res) => {

    const { email, password } = req.body;

    const query = "SELECT * FROM users WHERE email = ?";

    db.query(query, [email], async (err, result) => {

        if (err) {

            return res.status(500).json(err);

        }

        if (result.length === 0) {

            return res.status(404).json({
                message: "User not found"
            });

        }

        const user = result[0];

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {

            return res.status(401).json({
                message: "Invalid Password"
            });

        }

        const token = jwt.sign(

            {
                id: user.id,
                role: user.role
            },

            process.env.JWT_SECRET,

            {
                expiresIn: "1d"
            }

        );

        res.status(200).json({

            message: "Login Successful",

            token,

            user: {

                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role

            }

        });

    });

};

module.exports = {

    signup,
    login

};