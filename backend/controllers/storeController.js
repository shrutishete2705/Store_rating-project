const db = require("../config/db");

// Add Store
const addStore = (req, res) => {

    const { name, email, address } = req.body;

    if (!name || !email || !address) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const checkQuery = "SELECT * FROM stores WHERE email = ?";

    db.query(checkQuery, [email], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json(err);
        }

        if (result.length > 0) {
            return res.status(400).json({
                message: "Store email already exists"
            });
        }

        const query = `
            INSERT INTO stores(name,email,address)
            VALUES(?,?,?)
        `;

        db.query(query, [name, email, address], (err, result) => {

            if (err) {
                console.log(err);
                return res.status(500).json(err);
            }

            res.status(201).json({
                message: "Store Added Successfully",
                storeId: result.insertId
            });

        });

    });

};

// Get All Stores
const getStores = (req, res) => {

    const query = `
        SELECT
            stores.*,
            ROUND(AVG(ratings.rating),1) AS overall_rating
        FROM stores
        LEFT JOIN ratings
        ON stores.id = ratings.store_id
        GROUP BY stores.id
    `;

    db.query(query, (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// Search Stores
const searchStores = (req, res) => {

    const search = "%" + req.query.search + "%";

    const query = `
        SELECT
            stores.*,
            ROUND(AVG(ratings.rating),1) AS overall_rating
        FROM stores
        LEFT JOIN ratings
        ON stores.id = ratings.store_id
        WHERE
            stores.name LIKE ?
            OR stores.address LIKE ?
        GROUP BY stores.id
    `;

    db.query(query, [search, search], (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

};

module.exports = {
    addStore,
    getStores,
    searchStores
};