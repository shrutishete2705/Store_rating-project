const db = require("../config/db");

const ownerDashboard = (req, res) => {

    const ownerId = req.user.id;

    const query = `
        SELECT
            stores.id,
            stores.name,
            ROUND(AVG(ratings.rating),1) AS averageRating
        FROM stores
        LEFT JOIN ratings
        ON stores.id = ratings.store_id
        WHERE stores.owner_id = ?
        GROUP BY stores.id
    `;

    db.query(query, [ownerId], (err, storeResult) => {

        if (err)
            return res.status(500).json(err);

        if (storeResult.length === 0) {

            return res.json({
                averageRating: 0,
                users: []
            });

        }

        const storeId = storeResult[0].id;

        const usersQuery = `
            SELECT
                users.name,
                users.email,
                ratings.rating
            FROM ratings
            JOIN users
            ON ratings.user_id = users.id
            WHERE ratings.store_id = ?
        `;

        db.query(usersQuery, [storeId], (err, usersResult) => {

            if (err)
                return res.status(500).json(err);

            res.json({
                averageRating: storeResult[0].averageRating,
                users: usersResult
            });

        });

    });

};

module.exports = {
    ownerDashboard
};