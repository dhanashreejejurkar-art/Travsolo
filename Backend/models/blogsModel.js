
const { pool } = require("../config/db");

const createBlog = async (blogData) => {
    const {
        packageName,
        description,
        locations,
        attractions,
        duration,
        price,
        image
    } = blogData;

    const [result] = await pool.query(
        `INSERT INTO blogs 
        (packageName, description, locations, attractions, duration, price, image) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [
            packageName,
            description,
            JSON.stringify(locations),
            JSON.stringify(attractions),
            duration,
            price,
            image
        ]
    );

    return result;
};

const getAllBlogs = async () => {
    const [rows] = await pool.query("SELECT * FROM blogs ORDER BY id DESC");
    return rows;
};

const getBlogById = async (id) => {
    const [rows] = await pool.query(
        "SELECT * FROM blogs WHERE id = ?",
        [id]
    );

    return rows[0];
};

const deleteBlog = async (id) => {
    const [result] = await pool.query(
        "DELETE FROM blogs WHERE id = ?",
        [id]
    );

    return result;
};

module.exports = {
    createBlog,
    getAllBlogs,
    getBlogById,
    deleteBlog
};
