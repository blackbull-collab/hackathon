const db = require('../database/db');

class Alarm {
  static get(callback) {
    db.get("SELECT * FROM alarm WHERE id = 1", (err, row) => {
      if (err) {
        callback(err, null);
      } else {
        callback(null, { time: row.time, active: row.active === 1 });
      }
    });
  }

  static set(time, callback) {
    db.run("UPDATE alarm SET time = ?, active = 1 WHERE id = 1", [time], function(err) {
      callback(err, this.changes > 0);
    });
  }

  static stop(callback) {
    db.run("UPDATE alarm SET active = 0 WHERE id = 1", [], function(err) {
      callback(err, this.changes > 0);
    });
  }
}

module.exports = Alarm;