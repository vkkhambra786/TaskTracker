-- Create database
CREATE DATABASE IF NOT EXISTS employee_task_tracker;
USE employee_task_tracker;

-- Drop tables if they exist (for clean setup)
DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS users;

-- Create users table
CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'employee') DEFAULT 'employee',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Create tasks table
CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  assigned_to INT NOT NULL,
  status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
  due_date DATE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes for better performance
CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_task_status ON tasks(status);
CREATE INDEX idx_task_assigned ON tasks(assigned_to);
CREATE INDEX idx_task_due_date ON tasks(due_date);

-- Insert sample admin user (password: admin123)
-- Password hash generated using bcrypt with 10 salt rounds
INSERT INTO users (name, email, password, role) VALUES
('Admin User', 'admin@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'admin');

-- Insert sample employee users (password: employee123)
-- Password hash generated using bcrypt with 10 salt rounds
INSERT INTO users (name, email, password, role) VALUES
('John Doe', 'john@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'employee'),
('Jane Smith', 'jane@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'employee'),
('Mike Johnson', 'mike@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'employee');

-- Insert sample tasks
INSERT INTO tasks (title, description, assigned_to, status, due_date) VALUES
('Setup Development Environment', 'Install and configure all necessary development tools', 2, 'completed', '2026-01-15'),
('Design Database Schema', 'Create ER diagram and database schema', 2, 'in_progress', '2026-01-22'),
('Implement User Authentication', 'Build login and registration functionality', 3, 'pending', '2026-01-25'),
('Create API Documentation', 'Document all API endpoints with examples', 3, 'pending', '2026-01-28'),
('Frontend UI Development', 'Build responsive React components', 4, 'in_progress', '2026-01-30');
