-- Database Creation
CREATE DATABASE IF NOT EXISTS pharmacy_db;
USE pharmacy_db;

-- 1. Users Table (for Authentication)
CREATE TABLE IF NOT EXISTS users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- In a real app, store hashed passwords
    role ENUM('ADMIN', 'PHARMACIST') NOT NULL,
    full_name VARCHAR(100)
);

-- 2. Medicines Table
CREATE TABLE IF NOT EXISTS medicines (
    medicine_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    batch_number VARCHAR(50),
    manufacturer VARCHAR(100),
    price DECIMAL(10, 2) NOT NULL,
    quantity INT NOT NULL,
    expiry_date DATE,
    CHECK (quantity >= 0)
);

-- 3. Customers Table
CREATE TABLE IF NOT EXISTS customers (
    customer_id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    phone VARCHAR(15),
    email VARCHAR(100)
);

-- 4. Sales Table
CREATE TABLE IF NOT EXISTS sales (
    sale_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    sale_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    total_amount DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- 5. Sale Items Table (Linking Sales and Medicines)
CREATE TABLE IF NOT EXISTS sale_items (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    sale_id INT,
    medicine_id INT,
    quantity INT NOT NULL,
    price_per_unit DECIMAL(10, 2) NOT NULL,
    total_price DECIMAL(10, 2) NOT NULL,
    FOREIGN KEY (sale_id) REFERENCES sales(sale_id),
    FOREIGN KEY (medicine_id) REFERENCES medicines(medicine_id)
);

-- 6. Prescriptions Table
CREATE TABLE IF NOT EXISTS prescriptions (
    prescription_id INT AUTO_INCREMENT PRIMARY KEY,
    customer_id INT,
    doctor_name VARCHAR(100),
    prescription_date DATE,
    details TEXT,
    FOREIGN KEY (customer_id) REFERENCES customers(customer_id)
);

-- Sample Data Insertion

-- Admin User (password: admin123)
-- Pharmacist User (password: pharma123)
INSERT INTO users (username, password, role, full_name) VALUES 
('admin', 'admin123', 'ADMIN', 'System Administrator'),
('pharma', 'pharma123', 'PHARMACIST', 'John Doe')
ON DUPLICATE KEY UPDATE username=username;

-- Sample Medicines
INSERT INTO medicines (name, batch_number, manufacturer, price, quantity, expiry_date) VALUES 
('Paracetamol 500mg', 'B1001', 'GSK', 2.50, 100, '2025-12-31'),
('Amoxicillin 250mg', 'B1002', 'Sun Pharma', 15.00, 50, '2024-10-15'),
('Cetirizine 10mg', 'B1003', 'Cipla', 5.00, 200, '2026-05-20'),
('Vitamin C', 'B1004', 'Abbott', 3.00, 150, '2025-08-01'),
('Cough Syrup', 'B1005', 'Dabur', 85.00, 30, '2024-06-30')
ON DUPLICATE KEY UPDATE name=name;

-- Sample Customer
INSERT INTO customers (name, phone, email) VALUES 
('Alice Smith', '9876543210', 'alice@example.com')
ON DUPLICATE KEY UPDATE name=name;
