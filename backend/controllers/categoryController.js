import db from "../config/db.js";

//get: fetch all categories
export const getCategories = async (req, res) => {
    try {
        const [categories] = await db.query(
            `SELECT
        c.id,
        c.category_name,
        c.description,
        c.created_at,
        c.updated_at,
        COUNT(p.id) AS product_count
    FROM categories c
    LEFT JOIN products p ON c.id = p.category_id
    GROUP BY c.id  ORDER BY c.id DESC`
        );
        return res.status(200).json({
            message: "Categories fetched successfully",
            categories,
        });
    } catch (error) {
        console.error("get categories error:", error);
        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// GET: Fetch a single category
export const getCategoryById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid category ID",
            });
        }

        const [categories] = await db.query(
            `SELECT *
             FROM categories
             WHERE id = ?`,
            [id]
        );

        if (categories.length === 0) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        return res.status(200).json({
            message: "Category fetched successfully",
            category: categories[0],
        });

    } catch (error) {
        console.error("Get category error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};


// POST: Create a category
export const createCategory = async (req, res) => {
    try {
        const { category_name, description } = req.body;

        if (!category_name || !category_name.trim()) {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        const name = category_name.trim();
        const categoryDescription = description?.trim() || null;

        const [result] = await db.query(
            `INSERT INTO categories (category_name, description)
             VALUES (?, ?)`,
            [name, categoryDescription]
        );

        const [categories] = await db.query(
            `SELECT *
             FROM categories
             WHERE id = ?`,
            [result.insertId]
        );

        return res.status(201).json({
            message: "Category created successfully",
            category: categories[0],
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "A category with this name already exists",
            });
        }

        console.error("Create category error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};


// PUT: Update a category
export const updateCategory = async (req, res) => {
    try {
        const id = Number(req.params.id);
        const { category_name, description } = req.body;

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid category ID",
            });
        }

        if (typeof category_name !== "string" || !category_name.trim()) {
            return res.status(400).json({
                message: "Category name is required",
            });
        }

        const name = category_name.trim();
        const categoryDescription = description?.trim() || null;

        const [existingCategory] = await db.query(
            "SELECT id FROM categories WHERE id = ?",
            [id]
        );

        if (existingCategory.length === 0) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        await db.query(
            `UPDATE categories
             SET category_name = ?, description = ?
             WHERE id = ?`,
            [name, categoryDescription, id]
        );

        const [categories] = await db.query(
            `SELECT id, category_name, description, created_at, updated_at
             FROM categories
             WHERE id = ?`,
            [id]
        );

        return res.status(200).json({
            message: "Category updated successfully",
            category: categories[0],
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "A category with this name already exists",
            });
        }

        console.error("Update category error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};


// DELETE: Delete a category
export const deleteCategory = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid category ID",
            });
        }

        const [existingCategory] = await db.query(
            "SELECT id FROM categories WHERE id = ?",
            [id]
        );

        if (existingCategory.length === 0) {
            return res.status(404).json({
                message: "Category not found",
            });
        }

        await db.query(
            "DELETE FROM categories WHERE id = ?",
            [id]
        );

        return res.status(200).json({
            message: "Category deleted successfully",
        });

    } catch (error) {
        if (
            error.code === "ER_ROW_IS_REFERENCED_2" ||
            error.code === "ER_ROW_IS_REFERENCED"
        ) {
            return res.status(409).json({
                message: "Cannot delete this category because products are assigned to it",
            });
        }

        console.error("Delete category error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};