const Transaction = require('../models/transactionModel');

const transactionController = {
    // GET all transactions for a specific record
    getTransactionsByRecordId: (req, res) => {
        const { record_id } = req.params;
        
        Transaction.getByRecordId(record_id, (err, results) => {
            if (err) {
                console.error('Error fetching transactions:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            res.json(results);
        });
    },

    // GET all transactions
    getAllTransactions: (req, res) => {
        Transaction.getAll((err, results) => {
            if (err) {
                console.error('Error fetching all transactions:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            res.json(results);
        });
    },

    // GET single transaction by ID
    getTransactionById: (req, res) => {
        const { id } = req.params;
        
        Transaction.getById(id, (err, results) => {
            if (err) {
                console.error('Error fetching transaction:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (results.length === 0) {
                return res.status(404).json({ error: 'Transaction not found' });
            }
            
            res.json(results[0]);
        });
    },

    // CREATE new transaction
    createTransaction: (req, res) => {
        const { record_id, date, description, raqmadaigi, raqmwasolli, balance } = req.body;
        
        // Validation
        if (!record_id) {
            return res.status(400).json({ error: 'Record ID is required' });
        }
        
        Transaction.create(req.body, (err, results) => {
            if (err) {
                console.error('Error creating transaction:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            // Get the newly created transaction
            Transaction.getById(results.insertId, (err, newTransaction) => {
                if (err) {
                    console.error('Error fetching new transaction:', err);
                    return res.status(500).json({ error: 'Database error' });
                }
                
                res.status(201).json({
                    message: 'لین دین کامیابی سے محفوظ ہو گیا!',
                    transaction: newTransaction[0]
                });
            });
        });
    },

    // UPDATE transaction
    updateTransaction: (req, res) => {
        const { id } = req.params;
        
        Transaction.update(id, req.body, (err, results) => {
            if (err) {
                console.error('Error updating transaction:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Transaction not found' });
            }
            
            // Get updated transaction
            Transaction.getById(id, (err, updatedTransaction) => {
                if (err) {
                    console.error('Error fetching updated transaction:', err);
                    return res.status(500).json({ error: 'Database error' });
                }
                
                res.json({
                    message: 'لین دین کامیابی سے اپ ڈیٹ ہو گیا!',
                    transaction: updatedTransaction[0]
                });
            });
        });
    },

    // DELETE transaction
    deleteTransaction: (req, res) => {
        const { id } = req.params;
        
        Transaction.delete(id, (err, results) => {
            if (err) {
                console.error('Error deleting transaction:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Transaction not found' });
            }
            
            res.json({ message: 'لین دین کامیابی سے حذف ہو گیا!' });
        });
    }
};

module.exports = transactionController;