
const Blog = require("../models/blogsModel");

// Create Blog
exports.createBlog = async (req, res) => {
    try {
        const result = await Blog.createBlog(req.body);

        const newBlog = await Blog.getBlogById(result.insertId);

        res.status(201).json({
            message: "Blog created successfully!",
            blog: newBlog
        });

    } catch (error) {
        console.error("Create Blog Error:", error);
        res.status(500).json({ error: error.message });
    }
};

// Get All Blogs
exports.getBlogs = async (req, res) => {
    try {
        const blogs = await Blog.getAllBlogs();

        res.status(200).json(blogs);

    } catch (error) {
        console.error("Get Blogs Error:", error);
        res.status(500).json({ error: error.message });
    }
};

// Get Blog by ID
exports.getBlogById = async (req, res) => {
    try {
        const blog = await Blog.getBlogById(req.params.id);

        if (!blog) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json(blog);

    } catch (error) {
        console.error("Get Blog Error:", error);
        res.status(500).json({ error: error.message });
    }
};

// Delete Blog
exports.deleteBlog = async (req, res) => {
    try {
        const result = await Blog.deleteBlog(req.params.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Blog not found"
            });
        }

        res.status(200).json({
            message: "Blog deleted successfully!"
        });

    } catch (error) {
        console.error("Delete Blog Error:", error);
        res.status(500).json({ error: error.message });
    }
};
