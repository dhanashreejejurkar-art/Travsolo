
const { pool } = require("../config/db");

const createUser = async (username, email, password) => {
    const [result] = await pool.query(
        "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
        [username, email, password]
    );

    return result;
};

const getUserByEmail = async (email) => {
    const [rows] = await pool.query(
        "SELECT * FROM users WHERE email = ?",
        [email]
    );

    return rows[0];
};

const getUserByUsername = async (username) => {
    const [rows] = await pool.query(
        "SELECT * FROM users WHERE username = ?",
        [username]
    );

    return rows[0];
};

const getAllUsers = async () => {
    const [rows] = await pool.query("SELECT * FROM users");
    return rows;
};

const getUserById = async (id) => {
    const [rows] = await pool.query(
        "SELECT * FROM users WHERE id = ?",
        [id]
    );

    return rows[0];
};

const deleteUser = async (id) => {
    const [result] = await pool.query(
        "DELETE FROM users WHERE id = ?",
        [id]
    );

    return result;
};

module.exports = {
    createUser,
    getUserByEmail,
    getUserByUsername,
    getAllUsers,
    getUserById,
    deleteUser
};
