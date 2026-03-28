// models/customer.js
const db = require('../config/db');

class Customer {
  static async findAll() {
    const [rows] = await db.execute('SELECT * FROM customers ORDER BY created_at DESC');
    return rows;
  }

  static async findById(id) {
    const [rows] = await db.execute('SELECT * FROM customers WHERE id = ?', [id]);
    return rows[0];
  }

  static async create(customerData) {
    const { name, email, phone, company, user_id } = customerData;

    const params = [
      name || null,
      email || null,
      phone || null,
      company || null,
      user_id != null ? user_id : null,
    ];

    const [result] = await db.execute(
      'INSERT INTO customers (name, email, phone, company, user_id) VALUES (?, ?, ?, ?, ?)',
      params
    );
    return result.insertId;
  }

  static async update(id, customerData) {
    const { name, email, phone, company, user_id } = customerData;
    await db.execute(
      'UPDATE customers SET name = ?, email = ?, phone = ?, company = ?, user_id = ? WHERE id = ?',
      [name, email, phone, company, user_id, id]
    );
  }

  static async delete(id) {
    await db.execute('DELETE FROM customers WHERE id = ?', [id]);
  }

  static async getStats() {
    const [total] = await db.execute('SELECT COUNT(*) as count FROM customers');
    const [recent] = await db.execute(
      'SELECT COUNT(*) as count FROM customers WHERE created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)'
    );
    return {
      totalCustomers: total[0].count,
      recentCustomers: recent[0].count,
    };
  }

  static async findAllByUserId(userId) {
    const [rows] = await db.execute(
      'SELECT * FROM customers WHERE user_id = ? ORDER BY created_at DESC',
      [userId]
    );
    return rows;
  }

  static async getStatsByUserId(userId) {
    const [total] = await db.execute(
      'SELECT COUNT(*) as count FROM customers WHERE user_id = ?',
      [userId]
    );
    const [recent] = await db.execute(
      `SELECT COUNT(*) as count 
       FROM customers 
       WHERE user_id = ? AND created_at >= DATE_SUB(NOW(), INTERVAL 7 DAY)`,
      [userId]
    );
    return {
      totalCustomers: total[0].count,
      recentCustomers: recent[0].count,
    };
  }
}

module.exports = Customer;