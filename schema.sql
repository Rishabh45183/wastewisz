CREATE DATABASE IF NOT EXISTS wastewis_ai;

USE wastewis_ai;


-- =========================================
-- USERS
-- =========================================

CREATE TABLE users (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL UNIQUE,

    phone VARCHAR(20),

    password_hash VARCHAR(255) NOT NULL,

    role ENUM('user', 'vendor') NOT NULL DEFAULT 'user',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- =========================================
-- VENDORS
-- =========================================

CREATE TABLE vendors (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    business_name VARCHAR(150) NOT NULL,

    owner_name VARCHAR(100),

    phone VARCHAR(20),

    email VARCHAR(150),

    address TEXT,

    city VARCHAR(100),

    verified BOOLEAN DEFAULT FALSE,

    status VARCHAR(50) DEFAULT 'Pending Verification',

    rating DECIMAL(3,2) DEFAULT 5.00,

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE

);


-- =========================================
-- WASTE TYPES
-- =========================================

CREATE TABLE waste_types (

    id INT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(100) NOT NULL UNIQUE,

    category VARCHAR(100),

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP

);


-- =========================================
-- VENDOR WASTE TYPES
-- =========================================

CREATE TABLE vendor_waste_types (

    vendor_id INT NOT NULL,

    waste_type_id INT NOT NULL,

    PRIMARY KEY (
        vendor_id,
        waste_type_id
    ),

    FOREIGN KEY (vendor_id)
        REFERENCES vendors(id)
        ON DELETE CASCADE,

    FOREIGN KEY (waste_type_id)
        REFERENCES waste_types(id)
        ON DELETE CASCADE

);


-- =========================================
-- PICKUP REQUESTS
-- =========================================

CREATE TABLE pickup_requests (

    id INT AUTO_INCREMENT PRIMARY KEY,

    user_id INT NOT NULL,

    vendor_id INT,

    waste_type VARCHAR(100) NOT NULL,

    quantity DECIMAL(10,2),

    address TEXT NOT NULL,

    pickup_date DATE,

    message TEXT,

    status VARCHAR(50) DEFAULT 'Pending',

    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    FOREIGN KEY (vendor_id)
        REFERENCES vendors(id)
        ON DELETE SET NULL

);


-- =========================================
-- INSERT BASIC WASTE TYPES
-- =========================================

INSERT IGNORE INTO waste_types (name, category)
VALUES
('Plastic', 'Dry / Recyclable'),
('Paper', 'Dry / Recyclable'),
('Metal', 'Dry / Recyclable'),
('E-Waste', 'Electronic Waste'),
('Glass', 'Dry / Recyclable'),
('Textile', 'Dry / Recyclable'),
('Organic', 'Wet / Biodegradable');