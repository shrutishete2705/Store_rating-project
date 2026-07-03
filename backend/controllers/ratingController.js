const db = require("../config/db");

const addRating = (req, res) => {

    const userId = req.user.id;
    const { store_id, rating } = req.body;

    const checkQuery = `
        SELECT * FROM ratings
        WHERE user_id = ? AND store_id = ?
    `;

    db.query(checkQuery, [userId, store_id], (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        if (result.length > 0) {

            const updateQuery = `
                UPDATE ratings
                SET rating = ?
                WHERE user_id = ? AND store_id = ?
            `;

            db.query(updateQuery, [rating, userId, store_id], (err) => {

                if (err) {
                    return res.status(500).json(err);
                }

                return res.json({
                    message: "Rating Updated Successfully"
                });

            });

        } else {

            const insertQuery = `
                INSERT INTO ratings(user_id, store_id, rating)
                VALUES(?,?,?)
            `;

            db.query(insertQuery, [userId, store_id, rating], (err) => {

                if (err) {
                    return res.status(500).json(err);
                }

                res.status(201).json({
                    message: "Rating Submitted Successfully"
                });

            });

        }

    });

};

module.exports = {
    addRating
};