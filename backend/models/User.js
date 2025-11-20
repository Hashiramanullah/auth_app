import { query } from '../config/database.js';

class User {
  /**
   * Create a new user
   * @param {string} email - User email
   * @param {string} passwordHash - Hashed password
   * @returns {Promise<Object>} Created user (without password)
   */
  static async create(email, passwordHash) {
    try {
      const sql = `
        INSERT INTO auth_users (email, password_hash, created_at, updated_at)
        VALUES (?, ?, NOW(), NOW())
      `;
      const result = await query(sql, [email, passwordHash]);
      
      return await this.findById(result.insertId);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('User with this email already exists');
      }
      throw error;
    }
  }

  /**
   * Find user by ID
   * @param {number} id - User ID
   * @returns {Promise<Object|null>} User object or null
   */
  static async findById(id) {
    const sql = `
      SELECT id, email, created_at, updated_at
      FROM auth_users
      WHERE id = ?
    `;
    const results = await query(sql, [id]);
    return results.length > 0 ? results[0] : null;
  }

  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Promise<Object|null>} User object with password hash or null
   */
  static async findByEmail(email) {
    const sql = `
      SELECT id, email, password_hash, created_at, updated_at
      FROM auth_users
      WHERE email = ?
    `;
    const results = await query(sql, [email]);
    return results.length > 0 ? results[0] : null;
  }

  /**
   * Update user last login
   * @param {number} id - User ID
   * @returns {Promise<void>}
   */
  static async updateLastLogin(id) {
    const sql = `
      UPDATE auth_users
      SET last_login = NOW(), updated_at = NOW()
      WHERE id = ?
    `;
    await query(sql, [id]);
  }
}

export default User;

