const db = require('../config/database');

const Record = {
    // GET all records
    getAll: (callback) => {
        const query = 'SELECT * FROM detail ORDER BY city, sonoff DESC';
        db.query(query, callback);
    },

    // GET single record by ID
    getById: (id, callback) => {
        const query = 'SELECT * FROM detail WHERE id = ?';
        db.query(query, [id], callback);
    },

    // CREATE new record
    create: (recordData, callback) => {
        const { name, sonoff, city, phone } = recordData;
        const query = 'INSERT INTO detail (name, sonoff, city, phone) VALUES (?, ?, ?, ?)';
        db.query(query, [name, sonoff, city, phone], callback);
    },

    // UPDATE record
    update: (id, recordData, callback) => {
        const { name, sonoff, city, phone } = recordData;
        const query = 'UPDATE detail SET name = ?, sonoff = ?, city = ?, phone = ? WHERE id = ?';
        db.query(query, [name, sonoff, city, phone, id], callback);
    },

    // DELETE record
    delete: (id, callback) => {
        const query = 'DELETE FROM detail WHERE id = ?';
        db.query(query, [id], callback);
    }
};

module.exports = Record;