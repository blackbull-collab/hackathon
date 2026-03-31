const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'alarm.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS alarm (
    id INTEGER PRIMARY KEY,
    time TEXT,
    active INTEGER DEFAULT 0
  )`);

  // Insert default if not exists
  db.get("SELECT COUNT(*) as count FROM alarm", (err, row) => {
    if (row.count === 0) {
      db.run("INSERT INTO alarm (time, active) VALUES ('', 0)");
    }
  });
});

module.exports = db;