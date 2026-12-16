// import db from "../config/db.js";

// // GET /api/inventory
// export const getInventoryHistory = async (req, res) => {
//     try {
//         const [transactions] = await db.query(`SELECT
//     ti.id,
//     st.transaction_date AS date,
//     st.transaction_type AS type,
//     st.reference,
//     ti.product_name AS product,
//     ti.sku,

//     ti.item_total AS amount
// FROM stock_transactions st
// JOIN transaction_items ti
//     ON st.id = ti.transaction_id
// ORDER BY st.transaction_date DESC, ti.id DESC;`)

//     } catch (error) {
//         console.error("Get inventory history error:", error);

//         return res.status(500).json({
//             message: "Internal server error"
//         });
//     }
// };
