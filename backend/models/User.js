const db = require('../config/database');

class User {
  // Find user by email
  static async findByEmail(email) {
    const [rows] = await db.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  }

  // Find user by ID
  static async findById(id) {
    const [rows] = await db.execute(
      'SELECT id, name, email, role, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  }

  // Create new user
  static async create(userData) {
    const { name, email, password, role = 'employee' } = userData;
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role, created_at, updated_at) VALUES (?, ?, ?, ?, NOW(), NOW())',
      [name, email, password, role]
    );
    return result.insertId;
  }

  // Get all users
  static async findAll() {
    const [rows] = await db.execute(
      'SELECT id, name, email, role, created_at FROM users ORDER BY created_at DESC'
    );
    return rows;
  }

  // Get all employees only
  static async findAllEmployees() {
    const [rows] = await db.execute(
      'SELECT id, name, email, role, created_at FROM users WHERE role = ? ORDER BY name ASC',
      ['employee']
    );
    return rows;
  }

  // Update user
  static async update(id, userData) {
    const { name, email } = userData;
    const [result] = await db.execute(
      'UPDATE users SET name = ?, email = ? WHERE id = ?',
      [name, email, id]
    );
    return result.affectedRows;
  }

  // Delete user
  static async delete(id) {
    const [result] = await db.execute(
      'DELETE FROM users WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }
}

module.exports = User;
