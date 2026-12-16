
import db from "../config/db.js";
import { randomUUID } from "node:crypto";

const TAX_RATE = 18;

export const createPurchase = async (req, res) => {
    let connection;
    let transactionStarted = false;

    try {
        // STEP 1: Get data from frontend
        const {
            party_name,
            party_phone,
            transaction_date,
            notes,
            items
        } = req.body;

        // STEP 2: Validate invoice details
        if (!party_name?.trim() || !transaction_date || !Array.isArray(items) || items.length === 0) {
            return res.status(400).json({
                message: "Supplier name, date and at least one product are required"
            });
        }

        // if (!["Paid", "Pending", "Partial"].includes(payment_status)) {
        //     return res.status(400).json({
        //         message: "Invalid payment status"
        //     });
        // }

        // STEP 3: Validate products and calculate subtotal
        let subtotalCents = 0;

        const validatedItems = [];

        for (const item of items) {
            const productId = Number(item.product_id);
            const quantity = Number(item.quantity);
            const unitPrice = Number(item.unit_price);

            if (
                !Number.isInteger(productId) || productId <= 0 ||
                !Number.isInteger(quantity) || quantity <= 0 ||
                !Number.isFinite(unitPrice) || unitPrice < 0
            ) {
                return res.status(400).json({
                    message: "Invalid product, quantity or unit price"
                });
            }

            const priceCents = Math.round(unitPrice * 100);
            const itemTotalCents = quantity * priceCents;

            subtotalCents += itemTotalCents;

            validatedItems.push({
                product_id: productId,
                quantity,
                unit_price: priceCents / 100,
                item_total: itemTotalCents / 100
            });
        }

        const taxCents = Math.round(subtotalCents * TAX_RATE / 100);
        const grandTotalCents = subtotalCents + taxCents;

        // STEP 4: Start database transaction
        connection = await db.getConnection();

        await connection.beginTransaction();
        transactionStarted = true;

        // STEP 5: Check whether all selected products exist
        const productIds = [...new Set(
            validatedItems.map(item => item.product_id)
        )];

        const [products] = await connection.query(
            `SELECT id, product_name, sku
             FROM products
             WHERE id IN (?)
             FOR UPDATE`,
            [productIds]
        );

        if (products.length !== productIds.length) {
            throw new Error("One or more selected products do not exist");
        }

        // STEP 6: Create invoice in stock_transactions
        const temporaryReference = `TEMP-${randomUUID().slice(0, 20)}`;

        const [transactionResult] = await connection.query(
            `INSERT INTO stock_transactions
            (
                reference,
                transaction_type,
                party_name,
                party_phone,
                transaction_date,
                subtotal,
                tax_rate,
                tax_amount,
                grand_total,
                notes,
                created_by
            )
            VALUES (?, 'Purchase', ?, ?, ?, ?, ?, ?, ?,  ?, ?)`,
            [
                temporaryReference,
                party_name.trim(),
                party_phone?.trim() || null,
                transaction_date,
                subtotalCents / 100,
                TAX_RATE,
                taxCents / 100,
                grandTotalCents / 100,
                notes?.trim() || null,
                req.admin.id
            ]
        );

        const transactionId = transactionResult.insertId;

        // STEP 7: Generate final purchase reference
        const reference = `PUR-${String(transactionId).padStart(3, "0")}`;

        await connection.query(
            `UPDATE stock_transactions
             SET reference = ?
             WHERE id = ?`,
            [reference, transactionId]
        );

        // STEP 8: Save invoice products and increase stock
        for (const item of validatedItems) {
            const product = products.find(
                p => p.id === item.product_id
            );

            await connection.query(
                `INSERT INTO transaction_items
                (
                    transaction_id,
                    product_id,
                    product_name,
                    sku,
                    quantity,
                    unit_price,
                    item_total
                )
                VALUES (?, ?, ?, ?, ?, ?, ?)`,
                [
                    transactionId,
                    item.product_id,
                    product.product_name,
                    product.sku,
                    item.quantity,
                    item.unit_price,
                    item.item_total
                ]
            );

            await connection.query(
                `UPDATE products
                 SET current_stock = current_stock + ?
                 WHERE id = ?`,
                [item.quantity, item.product_id]
            );
        }

        // STEP 9: Get the saved invoice
        const [invoiceRows] = await connection.query(
            `SELECT * FROM stock_transactions WHERE id = ?`,
            [transactionId]
        );

        const [invoiceItems] = await connection.query(
            `SELECT * FROM transaction_items WHERE transaction_id = ?`,
            [transactionId]
        );

        // STEP 10: Commit database changes
        await connection.commit();
        transactionStarted = false;

        return res.status(201).json({
            message: "Purchase invoice created successfully",
            invoice: {
                ...invoiceRows[0],
                items: invoiceItems
            }
        });

    } catch (error) {
        if (transactionStarted && connection) {
            await connection.rollback();
        }

        console.error("Create purchase error:", error);

        const status = error.message?.includes("do not exist") ? 400 : 500;

        return res.status(status).json({
            message: status === 400
                ? error.message
                : "Failed to create purchase invoice"
        });

    } finally {
        if (connection) {
            connection.release();
        }
    }
};


// export const getPurchases = getStockTransactions("Purchase");

// export const getPurchaseById = getStockTransactionById("Purchase");