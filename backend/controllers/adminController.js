const db = require("../config/db");
const bcrypt = require("bcrypt");

// ======================
// ADD USER
// ======================

const addUser = async (req, res) => {

    const { name, email, password, address, role } = req.body;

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
            message: "Password must be 8-16 characters with one uppercase letter and one special character."
        });
    }

    // Address Validation
    if (address.length > 400) {
        return res.status(400).json({
            message: "Address cannot exceed 400 characters"
        });
    }

    try {

        const checkQuery = "SELECT * FROM users WHERE email = ?";

        db.query(checkQuery, [email], async (err, result) => {

            if (err)
                return res.status(500).json(err);

            if (result.length > 0) {
                return res.status(400).json({
                    message: "Email already exists"
                });
            }

            const hashedPassword = await bcrypt.hash(password, 10);

            const query = `
                INSERT INTO users(name,email,password,address,role)
                VALUES(?,?,?,?,?)
            `;

            db.query(
                query,
                [name, email, hashedPassword, address, role],
                (err, result) => {

                    if (err)
                        return res.status(500).json(err);

                    res.status(201).json({
                        message: "User Added Successfully",
                        userId: result.insertId
                    });

                }
            );

        });

    } catch (error) {

        res.status(500).json(error);

    }

};

// ======================
// DASHBOARD
// ======================

const dashboard = (req, res) => {

    const response = {};

    db.query("SELECT COUNT(*) AS totalUsers FROM users", (err, users) => {

        if (err)
            return res.status(500).json(err);

        response.totalUsers = users[0].totalUsers;

        db.query("SELECT COUNT(*) AS totalStores FROM stores", (err, stores) => {

            if (err)
                return res.status(500).json(err);

            response.totalStores = stores[0].totalStores;

            db.query("SELECT COUNT(*) AS totalRatings FROM ratings", (err, ratings) => {

                if (err)
                    return res.status(500).json(err);

                response.totalRatings = ratings[0].totalRatings;

                res.json(response);

            });

        });

    });

};

// ======================
// GET USERS WITH SORTING
// ======================

const getUsers = (req, res) => {

    const allowedSort = ["name", "email", "address", "role"];
    const allowedOrder = ["ASC", "DESC"];

    const sort = allowedSort.includes(req.query.sort)
        ? req.query.sort
        : "name";

    const order = allowedOrder.includes((req.query.order || "").toUpperCase())
        ? req.query.order.toUpperCase()
        : "ASC";

    const query = `
        SELECT
            id,
            name,
            email,
            address,
            role
        FROM users
        ORDER BY ${sort} ${order}
    `;

    db.query(query, (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// ======================
// SEARCH USERS
// ======================

const searchUsers = (req, res) => {

    const search = "%" + req.query.search + "%";

    const query = `
        SELECT
            id,
            name,
            email,
            address,
            role
        FROM users
        WHERE
            name LIKE ?
            OR email LIKE ?
            OR address LIKE ?
    `;

    db.query(query, [search, search, search], (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// ======================
// GET STORES WITH SORTING
// ======================

const getStores = (req, res) => {

    const allowedSort = ["name", "email", "address"];
    const allowedOrder = ["ASC", "DESC"];

    const sort = allowedSort.includes(req.query.sort)
        ? req.query.sort
        : "name";

    const order = allowedOrder.includes((req.query.order || "").toUpperCase())
        ? req.query.order.toUpperCase()
        : "ASC";

    const query = `
        SELECT
            stores.id,
            stores.name,
            stores.email,
            stores.address,
            stores.owner_id,
            ROUND(AVG(ratings.rating),1) AS overall_rating
        FROM stores
        LEFT JOIN ratings
        ON stores.id = ratings.store_id
        GROUP BY stores.id
        ORDER BY ${sort} ${order}
    `;

    db.query(query, (err, result) => {

        if (err)
            return res.status(500).json(err);

        res.json(result);

    });

};

// ======================
// EXPORTS
// ======================

module.exports = {
    addUser,
    dashboard,
    getUsers,
    searchUsers,
    getStores
};