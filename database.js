import * as SQLite from 'expo-sqlite';

let db;

// Initialize database asynchronously
const initDatabase = async () => {
  if (!db) {
    db = await SQLite.openDatabaseAsync('little_lemon');
  }
  return db;
};

export async function createTable() {
  const database = await initDatabase();
  await database.execAsync(`
    CREATE TABLE IF NOT EXISTS menuitems (
      id INTEGER PRIMARY KEY NOT NULL, 
      uuid TEXT, 
      title TEXT, 
      price TEXT, 
      category TEXT
    );
  `);
}

export async function getMenuItems() {
  const database = await initDatabase();
  const allRows = await database.getAllAsync('SELECT * FROM menuitems');
  return allRows;
}

export async function saveMenuItems(menuItems) {
  const database = await initDatabase();
  
  // Use a transaction for batch insert
  await database.withTransactionAsync(async () => {
    const statement = await database.prepareAsync(
      'INSERT INTO menuitems (id, uuid, title, price, category) VALUES (?, ?, ?, ?, ?)'
    );
    
    try {
      for (const item of menuItems) {
        await statement.executeAsync([
          item.id,
          item.uuid,
          item.title,
          item.price,
          item.category
        ]);
      }
    } finally {
      await statement.finalizeAsync();
    }
  });
}

export async function filterByQueryAndCategories(query, activeCategories) {
  const database = await initDatabase();
  
  // Build the SQL query with placeholders for categories
  const categoryPlaceholders = activeCategories.map(() => '?').join(', ');
  
  const result = await database.getAllAsync(
    `SELECT * FROM menuitems WHERE title LIKE ? AND category IN (${categoryPlaceholders})`,
    [`%${query}%`, ...activeCategories]
  );
  
  return result;
}
