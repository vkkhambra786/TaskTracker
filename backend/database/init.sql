DROP TABLE IF EXISTS tasks;
DROP TABLE IF EXISTS users;

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('admin', 'employee') DEFAULT 'employee',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at DATETIME
);

CREATE TABLE tasks (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  assigned_to INT NOT NULL,
  status ENUM('pending', 'in_progress', 'completed') DEFAULT 'pending',
  due_date DATE NOT NULL,
  created_at DATETIME,
  updated_at DATETIME,
  FOREIGN KEY (assigned_to) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_user_email ON users(email);
CREATE INDEX idx_task_status ON tasks(status);
CREATE INDEX idx_task_assigned ON tasks(assigned_to);
CREATE INDEX idx_task_due_date ON tasks(due_date);

INSERT INTO users (name, email, password, role) VALUES ('Admin User', 'admin@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'admin');

INSERT INTO users (name, email, password, role) VALUES ('John Doe', 'john@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'employee');
INSERT INTO users (name, email, password, role) VALUES ('Jane Smith', 'jane@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'employee');
INSERT INTO users (name, email, password, role) VALUES ('Mike Johnson', 'mike@example.com', '$2a$10$rT4gPZZ9N9L9wZ9C5ZC5ZeX5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5Z5a', 'employee');

INSERT INTO tasks (title, description, assigned_to, status, due_date) VALUES ('Setup Development Environment', 'Install and configure all necessary development tools', 2, 'completed', '2026-01-15');
INSERT INTO tasks (title, description, assigned_to, status, due_date) VALUES ('Design Database Schema', 'Create ER diagram and database schema', 2, 'in_progress', '2026-01-22');
INSERT INTO tasks (title, description, assigned_to, status, due_date) VALUES ('Implement User Authentication', 'Build login and registration functionality', 3, 'pending', '2026-01-25');
INSERT INTO tasks (title, description, assigned_to, status, due_date) VALUES ('Create API Documentation', 'Document all API endpoints with examples', 3, 'pending', '2026-01-28');
INSERT INTO tasks (title, description, assigned_to, status, due_date) VALUES ('Frontend UI Development', 'Build responsive React components', 4, 'in_progress', '2026-01-30');
