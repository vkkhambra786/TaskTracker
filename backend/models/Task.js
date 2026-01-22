const db = require('../config/database');

class Task {
  // Create new task
  static async create(taskData) {
    const { title, description, assigned_to, status = 'pending', due_date } = taskData;
    const [result] = await db.execute(
      'INSERT INTO tasks (title, description, assigned_to, status, due_date, created_at, updated_at) VALUES (?, ?, ?, ?, ?, NOW(), NOW())',
      [title, description, assigned_to, status, due_date]
    );
    return result.insertId;
  }

  // Get all tasks with user details (SQL JOIN)
  static async findAll(filters = {}) {
    let query = `
      SELECT 
        tasks.id,
        tasks.title,
        tasks.description,
        tasks.status,
        tasks.due_date,
        tasks.created_at,
        tasks.updated_at,
        users.id as assigned_to_id,
        users.name as assigned_to_name,
        users.email as assigned_to_email
      FROM tasks
      INNER JOIN users ON tasks.assigned_to = users.id
    `;
    
    const conditions = [];
    const params = [];

    if (filters.status) {
      conditions.push('tasks.status = ?');
      params.push(filters.status);
    }

    if (filters.assigned_to) {
      conditions.push('tasks.assigned_to = ?');
      params.push(filters.assigned_to);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    query += ' ORDER BY tasks.due_date ASC, tasks.created_at DESC';

    const [rows] = await db.execute(query, params);
    
    // Transform the data to a more usable format
    return rows.map(row => ({
      id: row.id,
      title: row.title,
      description: row.description,
      status: row.status,
      due_date: row.due_date,
      created_at: row.created_at,
      updated_at: row.updated_at,
      assigned_to: {
        id: row.assigned_to_id,
        name: row.assigned_to_name,
        email: row.assigned_to_email
      }
    }));
  }

  // Get task by ID with user details (SQL JOIN)
  static async findById(id) {
    const [rows] = await db.execute(
      `SELECT 
        tasks.id,
        tasks.title,
        tasks.description,
        tasks.status,
        tasks.due_date,
        tasks.created_at,
        tasks.updated_at,
        users.id as assigned_to_id,
        users.name as assigned_to_name,
        users.email as assigned_to_email
      FROM tasks
      INNER JOIN users ON tasks.assigned_to = users.id
      WHERE tasks.id = ?`,
      [id]
    );

    if (rows.length === 0) return null;

    const row = rows[0];
    return {
      id: row.id,
      title: row.title,
      description: row.description,
      status: row.status,
      due_date: row.due_date,
      created_at: row.created_at,
      updated_at: row.updated_at,
      assigned_to: {
        id: row.assigned_to_id,
        name: row.assigned_to_name,
        email: row.assigned_to_email
      }
    };
  }

  // Get tasks by user ID (for employees to see their tasks)
  static async findByUserId(userId, filters = {}) {
    let query = `
      SELECT 
        tasks.id,
        tasks.title,
        tasks.description,
        tasks.status,
        tasks.due_date,
        tasks.created_at,
        tasks.updated_at,
        users.id as assigned_to_id,
        users.name as assigned_to_name,
        users.email as assigned_to_email
      FROM tasks
      INNER JOIN users ON tasks.assigned_to = users.id
      WHERE tasks.assigned_to = ?
    `;

    const params = [userId];

    if (filters.status) {
      query += ' AND tasks.status = ?';
      params.push(filters.status);
    }

    query += ' ORDER BY tasks.due_date ASC, tasks.created_at DESC';

    const [rows] = await db.execute(query, params);

    return rows.map(row => ({
      id: row.id,
      title: row.title,
      description: row.description,
      status: row.status,
      due_date: row.due_date,
      created_at: row.created_at,
      updated_at: row.updated_at,
      assigned_to: {
        id: row.assigned_to_id,
        name: row.assigned_to_name,
        email: row.assigned_to_email
      }
    }));
  }

  // Update task
  static async update(id, taskData) {
    const fields = [];
    const params = [];

    if (taskData.title !== undefined) {
      fields.push('title = ?');
      params.push(taskData.title);
    }
    if (taskData.description !== undefined) {
      fields.push('description = ?');
      params.push(taskData.description);
    }
    if (taskData.status !== undefined) {
      fields.push('status = ?');
      params.push(taskData.status);
    }
    if (taskData.due_date !== undefined) {
      fields.push('due_date = ?');
      params.push(taskData.due_date);
    }
    if (taskData.assigned_to !== undefined) {
      fields.push('assigned_to = ?');
      params.push(taskData.assigned_to);
    }

    // Always update the updated_at timestamp
    fields.push('updated_at = NOW()');

    if (fields.length === 0) {
      return 0;
    }

    params.push(id);

    const query = `UPDATE tasks SET ${fields.join(', ')} WHERE id = ?`;
    const [result] = await db.execute(query, params);
    return result.affectedRows;
  }

  // Delete task
  static async delete(id) {
    const [result] = await db.execute(
      'DELETE FROM tasks WHERE id = ?',
      [id]
    );
    return result.affectedRows;
  }

  // Get task statistics
  static async getStatistics(userId = null) {
    let query = `
      SELECT 
        COUNT(*) as total,
        SUM(CASE WHEN status = 'pending' THEN 1 ELSE 0 END) as pending,
        SUM(CASE WHEN status = 'in_progress' THEN 1 ELSE 0 END) as in_progress,
        SUM(CASE WHEN status = 'completed' THEN 1 ELSE 0 END) as completed
      FROM tasks
    `;
    
    const params = [];
    if (userId) {
      query += ' WHERE assigned_to = ?';
      params.push(userId);
    }

    const [rows] = await db.execute(query, params);
    return rows[0];
  }
}

module.exports = Task;
