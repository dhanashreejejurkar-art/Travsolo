const express = require("express");
const app = express();
const cors = require("cors");
const morgan = require("morgan");
require("colors");
require("dotenv").config();

const connectDB = require("./config/db");

const port = process.env.PORT || 3001;

const userRoutes = require("./routes/userRoutes");
const blogRoutes = require("./routes/blogsRoutes");
const { pool } = require("./config/db");

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

const requireDatabase = async (req, res, next) => {
    try {
        await pool.query("SELECT 1");
        next();
    } catch (error) {
        console.error("DATABASE_CONNECTION_ERROR:", error.message);
        res.status(503).json({
            error: "Database unavailable",
            message: "MySQL database connection failed."
        });
    }
};

app.get("/health", async (req, res) => {
    try {
        await pool.query("SELECT 1");
        res.status(200).json({
            status: "ok",
            database: "connected"
        });
    } catch (error) {
        res.status(503).json({
            status: "degraded",
            database: "disconnected",
            databaseError: error.message
        });
    }
});

app.use("/api/v1/user", (req, res, next) => {
    if (req.method === "POST" && req.path === "/logout") {
        return next();
    }
    return requireDatabase(req, res, next);
}, userRoutes);

app.use("/api/v1/blogs", requireDatabase, blogRoutes);

const startServer = async () => {
    try {
        await connectDB();

        app.listen(port, () => {
            console.log(`Server running on port ${port}`.yellow.bold);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};

if (process.env.NODE_ENV !== "production") {
    startServer();
}

module.exports = app;