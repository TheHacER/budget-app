const db = require('../config/database');

class PlaidItem {
  static async create(item_id, access_token, institution_name) {
    const database = await db.openDb();
    const sql = `INSERT INTO plaid_items (item_id, access_token, institution_name) VALUES (?, ?, ?)`;
    await database.run(sql, item_id, access_token, institution_name);
  }

  static async findById(item_id) {
    const database = await db.openDb();
    const sql = `SELECT * FROM plaid_items WHERE item_id = ?`;
    return await database.get(sql, item_id);
  }

  static async findAll() {
    const database = await db.openDb();
    const sql = `SELECT * FROM plaid_items`;
    return await database.all(sql);
  }

  static async updateSyncTimestamp(item_id) {
    const database = await db.openDb();
    const sql = `UPDATE plaid_items SET last_synced_at = CURRENT_TIMESTAMP WHERE item_id = ?`;
    await database.run(sql, item_id);
  }

  static async getSyncCount(item_id) {
    const database = await db.openDb();
    const sql = `SELECT sync_count_today, last_sync_attempt FROM plaid_items WHERE item_id = ?`;
    return await database.get(sql, item_id);
  }

  static async incrementSyncCount(item_id) {
    const database = await db.openDb();
    const sql = `UPDATE plaid_items SET sync_count_today = sync_count_today + 1, last_sync_attempt = CURRENT_TIMESTAMP WHERE item_id = ?`;
    await database.run(sql, item_id);
  }

  static async resetSyncCount() {
    const database = await db.openDb();
    const sql = `UPDATE plaid_items SET sync_count_today = 0`;
    await database.run(sql);
  }
}

module.exports = PlaidItem;
