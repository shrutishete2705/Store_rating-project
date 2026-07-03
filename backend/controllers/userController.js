const db = require("../config/db");
const bcrypt = require("bcrypt");

// =========================
// Get Logged-in User Profile
// =========================

const getProfile = (req, res) => {

    const userId = req.user.id;

    const query = `
        SELECT id, name, email, address, role
        FROM users
        WHERE id = ?
    `;

    db.query(query, [userId], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json(result[0]);

    });

};

// =========================
// Change Password
// =========================

const changePassword = async (req, res) => {

    const userId = req.user.id;

    const { oldPassword, newPassword } = req.body;

    try {

        const query = "SELECT * FROM users WHERE id = ?";

        db.query(query, [userId], async (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            if (result.length === 0) {
                return res.status(404).json({
                    message: "User not found"
                });
            }

            const user = result[0];

            const isMatch = await bcrypt.compare(
                oldPassword,
                user.password
            );

            if (!isMatch) {
                return res.status(401).json({
                    message: "Old Password is incorrect"
                });
            }

            const hashedPassword = await bcrypt.hash(newPassword, 10);

            const updateQuery = `
                UPDATE users
                SET password = ?
                WHERE id = ?
            `;

            db.query(updateQuery, [hashedPassword, userId], (err) => {

                if (err) {
                    return res.status(500).json(err);
                }

                res.json({
                    message: "Password Changed Successfully"
                });

            });

        });

    }

    catch (error) {

        res.status(500).json(error);

    }

};

module.exports = {
    getProfile,
    changePassword
};