-- Database: crm_db
CREATE DATABASE IF NOT EXISTS crm_db;
USE crm_db;

-- Users table
CREATE TABLE `users` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150) NOT NULL UNIQUE,
  `password` TEXT NOT NULL,
  `role` VARCHAR(20) DEFAULT 'user',
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
);

-- Sample admin user
INSERT INTO `users` (`name`, `email`, `password`, `role`) VALUES
('Admin', 'admin@gmail.com', '$2b$10$GzFdzB0rQrGv8F2sDExz5O8RbCqGj0O9Y5Pv1C4sQ.6L0pCr2DlPO', 'admin');

-- Customers table
CREATE TABLE `customers` (
  `id` INT NOT NULL AUTO_INCREMENT,
  `name` VARCHAR(100) NOT NULL,
  `email` VARCHAR(150),
  `phone` VARCHAR(50),
  `company` VARCHAR(100),
  `user_id` INT,
  `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`),
  FOREIGN KEY (`user_id`) REFERENCES `users`(`id`) ON DELETE CASCADE
);


admin password =  admin123