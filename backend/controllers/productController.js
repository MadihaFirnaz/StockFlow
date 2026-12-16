import db from "../config/db.js";

const getStockStatus = (stock) => {
    if (stock === 0) {
        return "Out of Stock";
    }

    if (stock <= 5) {
        return "Low Stock";
    }

    return "In Stock";
};

//get : fetch all products
export const getProducts = async (req, res) => {
    try {
        const [products] = await db.query(`SELECT 
                p.*,
                c.category_name
            FROM products p
            JOIN categories c ON p.category_id = c.id   ORDER BY p.id DESC`);
        const updatedProducts = products.map(product => ({
            ...product,
            stock_status: getStockStatus(product.current_stock)
        }));
        return res.status(200).json({
            message: "Products fetched successfully",
            products: updatedProducts
        })
    } catch (error) {
        console.error("get products error:", error);
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

//get: fetch a single product 
export const getProductById = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const [products] = await db.query(
            `SELECT 
                p.*,
                c.category_name
             FROM products p
             JOIN categories c ON p.category_id = c.id
             WHERE p.id = ?`, [id]
        );
        if (product.length === 0) {
            return res.status(404)({
                message: "Product not found"
            })
        }
        return res.status(200).json({
            message: "Product fetched successfully",
            product: products[0],
        })
    } catch (error) {
        console.error("Get product error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
}

//  "category_id": 8,
//         "product_name": "External SSD 500GB",
//         "sku": "STORE001",
//         "description": "Portable 500GB solid state drive",
//         "unit_price": "3999.00",
//         "current_stock": 0,

//POST: Create a product
export const createProduct = async (req, res) => {
    try {
        const { category_id, product_name, sku, unit_price, description } = req.body;

        if (
            !product_name?.trim() ||
            !sku?.trim() ||
            category_id === undefined ||
            unit_price === undefined
        ) {
            return res.status(400).json({
                message: "Category, product name, SKU and unit price are required"
            });
        }

        const categoryId = Number(category_id);
        const price = Number(unit_price);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "Invalid category ID"
            });
        }

        if (!Number.isFinite(price) || price < 0) {
            return res.status(400).json({
                message: "Invalid unit price"
            });
        }

        const name = product_name.trim();
        const productSku = sku.trim();
        const productDescription = description?.trim() || null;


        const [result] = await db.query(
            `INSERT INTO products
            (category_id, product_name, sku, description, unit_price)
            VALUES (?, ?, ?, ?, ?)`,
            [categoryId, name, productSku, productDescription, price]
        );

        const [products] = await db.query(
            `SELECT *
             FROM products
             WHERE id = ?`,
            [result.insertId]
        );

        return res.status(201).json({
            message: "Product created successfully",
            category: products[0],
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "A product with this SKU already exists",
            });
        }
        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                message: "Selected category does not exist"
            });
        }

        console.error("Create product error:", error);
        return res.status(500).json({
            message: "Internal server error",
        });
    }
};


// PUT: Update a product
export const updateProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        const {
            category_id,
            product_name,
            sku,
            unit_price,
            description
        } = req.body;

        // Validate required fields
        if (
            !product_name?.trim() ||
            !sku?.trim() ||
            category_id === undefined ||
            unit_price === undefined
        ) {
            return res.status(400).json({
                message: "Category, product name, SKU and unit price are required"
            });
        }

        const categoryId = Number(category_id);
        const price = Number(unit_price);

        if (!Number.isInteger(categoryId) || categoryId <= 0) {
            return res.status(400).json({
                message: "Invalid category ID"
            });
        }

        if (!Number.isFinite(price) || price < 0) {
            return res.status(400).json({
                message: "Invalid unit price"
            });
        }

        // Check whether product exists
        const [existingProduct] = await db.query(
            `SELECT id FROM products WHERE id = ?`,
            [id]
        );

        if (existingProduct.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        const name = product_name.trim();
        const productSku = sku.trim();
        const productDescription = description?.trim() || null;

        // Update product
        await db.query(
            `UPDATE products
             SET category_id = ?,
                 product_name = ?,
                 sku = ?,
                 unit_price = ?,
                 description = ?
             WHERE id = ?`,
            [
                categoryId,
                name,
                productSku,
                price,
                productDescription,
                id
            ]
        );

        // Fetch updated product
        const [products] = await db.query(
            `SELECT * FROM products WHERE id = ?`,
            [id]
        );

        return res.status(200).json({
            message: "Product updated successfully",
            product: products[0]
        });

    } catch (error) {
        if (error.code === "ER_DUP_ENTRY") {
            return res.status(409).json({
                message: "A product with this SKU already exists"
            });
        }

        if (error.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({
                message: "Selected category does not exist"
            });
        }

        console.error("Update product error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};

// DELETE: Delete a product
export const deleteProduct = async (req, res) => {
    try {
        const id = Number(req.params.id);

        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({
                message: "Invalid product ID"
            });
        }

        // Check whether product exists
        const [existingProduct] = await db.query(
            `SELECT id FROM products WHERE id = ?`,
            [id]
        );

        if (existingProduct.length === 0) {
            return res.status(404).json({
                message: "Product not found"
            });
        }

        await db.query(
            `DELETE FROM products WHERE id = ?`,
            [id]
        );

        return res.status(200).json({
            message: "Product deleted successfully"
        });

    } catch (error) {
        if (
            error.code === "ER_ROW_IS_REFERENCED_2" ||
            error.code === "ER_ROW_IS_REFERENCED"
        ) {
            return res.status(409).json({
                message: "Cannot delete this product because it is used in existing transactions"
            });
        }

        console.error("Delete product error:", error);

        return res.status(500).json({
            message: "Internal server error"
        });
    }
};