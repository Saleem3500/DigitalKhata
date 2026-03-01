const db = require('../config/database');

const Transaction = {
    getByRecordId: (record_id, callback) => {
        const query = 'SELECT * FROM transactions WHERE record_id = ? ORDER BY date asc';
        db.query(query, [record_id], callback);
    },

    // GET all transactions with record details
    getAll: (callback) => {
        const query = `
            SELECT t.*, d.name, d.sonoff, d.city, d.phone 
            FROM transactions t 
            LEFT JOIN detail d ON t.record_id = d.id 
            ORDER BY t.created_at DESC
        `;
        db.query(query, callback);
    },

    // GET single transaction by ID
    getById: (id, callback) => {
        const query = 'SELECT * FROM transactions WHERE id = ?';
        db.query(query, [id], callback);
    },

    // CREATE new transaction
    create: (transactionData, callback) => {
        const { record_id, date, description, raqmadaigi, raqmwasolli, balance } = transactionData;
        const query = `
            INSERT INTO transactions (record_id, date, description, raqmadaigi, raqmwasolli, balance) 
            VALUES (?, ?, ?, ?, ?, ?)
        `;
        db.query(query, [record_id, date, description, raqmadaigi, raqmwasolli, balance], callback);
    },

    // UPDATE transaction
    update: (id, transactionData, callback) => {
        const { date, description, raqmadaigi, raqmwasolli, balance } = transactionData;
        const query = `
            UPDATE transactions 
            SET date = ?, description = ?, raqmadaigi = ?, raqmwasolli = ?, balance = ? 
            WHERE id = ?
        `;
        db.query(query, [date, description, raqmadaigi, raqmwasolli, balance, id], callback);
    },

    // DELETE transaction
    delete: (id, callback) => {
        const query = 'DELETE FROM transactions WHERE id = ?';
        db.query(query, [id], callback);
    }
};

module.exports = Transaction;