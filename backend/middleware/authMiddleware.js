import jwt from "jsonwebtoken";

const authMiddleware = (req, res, next) => {
    try {
        const token = req.cookies.stockflow_token;

        if (!token) {
            return res.status(401).json({
                message: "Authentication required. Please login."
            })
        }

        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Attach admin details to request
        req.admin = decoded;

        next();

    }
    catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });

    }
}

export default authMiddleware;