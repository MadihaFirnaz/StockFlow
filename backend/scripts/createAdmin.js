import db from "../config/db.js";
import bcrypt from "bcryptjs";

const createAdmin = async () => {
    try {
        const fullName = "Admin User";
        const email = "admin@stockflow.com"
        const password = "Admin@123";
        const phone = "9876543210"

        //check whether an admin already exists
        const [existingAdmin] = await db.query(
            "select id from admin_users where email = ?", [email]
        );
        if (existingAdmin.length > 0) {
            console.log("Admin already exists");
            return;
        }

        // Hash the password
        const hashedPassword = await bcrypt.hash(password, 10);

        //Insert admin into database
        await db.query(`insert into admin_users (full_name, email, password_hash,phone) values(?,?,?,?)`, [fullName, email, hashedPassword, phone]);

        console.log("admin created successfully");

    }
    catch (error) {
        console.error("Error creating admin", error.message);
    }
    finally {
        await db.end();
    }
}

createAdmin();