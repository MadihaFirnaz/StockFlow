import express from "express";
import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import purchaseRoutes from "./routes/purchaseRoutes.js";
// import saleRoutes from "./routes/saleRoutes.js";
// import inventoryRoutes from "./routes/inventoryRoutes.js";

const app = express();
const PORT = 5000;

// Middleware
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true,
}));

app.use(express.json());
app.use(cookieParser());

// Routes

app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes)
app.use("/api/products", productRoutes)
app.use("/api/purchases", purchaseRoutes);
// app.use("/api/sales", saleRoutes);
// app.use("/api/inventory", inventoryRoutes);

app.get("/", (req, res) => {
    res.send("Stockflow Backend is running!");
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)

});