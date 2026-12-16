# StockFlow – Inventory Management System

A full-stack inventory management application built to simplify product management, purchasing, sales, and stock monitoring through an intuitive admin dashboard.


> **Project Status:** This project is currently under active development. Features and functionality may be updated as development progresses.

## Screenshots


### Admin Login
![StockFlow Login](screenshots/login.png)

### Dashboard
![StockFlow Dashboard](screenshots/dashboard.png)

### Product Management
![Product Management](screenshots/products.png)

### Category Management
![Category Management](screenshots/categories.png)

### Purchase Management
![Purchase Management](screenshots/purchases.png)

### Sales Management
![Sales Management](screenshots/sales.png)

### Inventory Management
![Inventory Management](screenshots/inventory.png)

> Screenshots showcase the application's user interface.

## Features

- **Admin Authentication:** Secure admin login and protected routes.
- **Dashboard:** Overview of products, low-stock items, out-of-stock items and inventory activity.
- **Category Management:** Organise products into categories.
- **Product Management:** Manage product information and details.
- **Purchase Management:** Manage purchase invoices and purchased products.
- **Sales Management:** Manage sales invoices and sold products.
- **Inventory Management:** Monitor available stock and inventory movements.
- **Low Stock Monitoring:** Identify products with low stock levels.
- **Profile Management:** View and manage administrator details.
- **Form Validation:** Validate user inputs using React Hook Form.

## Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- React Hook Form
- Lucide React

### Backend
- Node.js
- Express.js
- MySQL
- JSON Web Token (JWT)
- dotenv

### Tools
- Git
- GitHub
- VS Code
- Postman

## Project Structure

```text

StockFlow/
│
├── frontend/       # React frontend application
├── backend/        # Node.js and Express backend
├── screenshots/   # Application screenshots
│
├── .gitignore
└── README.md

```

*The structure is illustrative; adjust it to match the actual project folders.*

## Installation and Setup

### Prerequisites

- Node.js
- npm
- MySQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/MadihaFirnaz/StockFlow.git
cd stockflow
```

### 2. Setup Frontend

```bash
cd frontend
npm install
```

Create a `.env` file in the frontend folder:

```env
VITE_API_BASE_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

### 3. Setup Backend

Open another terminal:

```bash
cd backend
npm install
```

Create a `.env` file in the backend folder:

```env
PORT=5000
DB_HOST=localhost
DB_USER=your_mysql_username
DB_PASSWORD=your_mysql_password
DB_NAME=stockflow
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
NODE_ENV=development

```

Start the backend:

```bash
npm run dev
```

### 4. Database Configuration

1. Create a MySQL database named `stockflow`.
2. Configure the database credentials in the backend `.env` file.
3. Execute the database initialization SQL script to create the required tables.
4. Ensure the MySQL server is running before starting the backend.

Refer to the backend database scripts for the table definitions and configuration.

### 5. Initial Admin Setup

After configuring the database and creating the required tables, run the following command from the backend directory to create the initial administrator account:

```bash
node scripts/createAdmin.js
```

The script initializes the admin account in the database.

Use the configured administrator credentials to log in to StockFlow.

## Environment Variables

Environment files are excluded from version control to protect sensitive configuration details.

Refer to `.env.example` files for the required configuration.

## Future Enhancements

- Advanced inventory reports.
- Improved dashboard analytics.
- Additional business management features.

## Author

**Madiha Firnaz**

Full Stack Web Development Project

