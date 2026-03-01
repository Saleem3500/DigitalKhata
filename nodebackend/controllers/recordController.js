const Record = require('../models/recordModel');

const recordController = {
    // GET all records
    getAllRecords: (req, res) => {
        Record.getAll((err, results) => {
            if (err) {
                console.error('Error fetching records:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            res.json(results);
        });
    },

    // GET single record by ID
    getRecordById: (req, res) => {
        const { id } = req.params;
        
        Record.getById(id, (err, results) => {
            if (err) {
                console.error('Error fetching record:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (results.length === 0) {
                return res.status(404).json({ error: 'Record not found' });
            }
            
            res.json(results[0]);
        });
    },

    // CREATE new record
    createRecord: (req, res) => {
        const { name, sonoff, city, phone } = req.body;
        
        // Validation
        if (!name || !sonoff || !city || !phone) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        
        Record.create(req.body, (err, results) => {
            if (err) {
                console.error('Error creating record:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            res.json({
                id: results.insertId,
                message: 'ریکارڈ کامیابی سے محفوظ کر لیا گیا!',
                record: { id: results.insertId, name, sonoff, city, phone }
            });
        });
    },

    // UPDATE record
    updateRecord: (req, res) => {
        const { id } = req.params;
        const { name, sonoff, city, phone } = req.body;
        
        // Validation
        if (!name || !sonoff || !city || !phone) {
            return res.status(400).json({ error: 'All fields are required' });
        }
        
        Record.update(id, req.body, (err, results) => {
            if (err) {
                console.error('Error updating record:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Record not found' });
            }
            
            res.json({
                message: 'ریکارڈ کامیابی سے اپ ڈیٹ کر لیا گیا!',
                record: { id: parseInt(id), name, sonoff, city, phone }
            });
        });
    },

    // DELETE record
    deleteRecord: (req, res) => {
        const { id } = req.params;
        
        Record.delete(id, (err, results) => {
            if (err) {
                console.error('Error deleting record:', err);
                return res.status(500).json({ error: 'Database error' });
            }
            
            if (results.affectedRows === 0) {
                return res.status(404).json({ error: 'Record not found' });
            }
            
            res.json({ message: 'ریکارڈ کامیابی سے حذف کر دیا گیا!' });
        });
    }
};

module.exports = recordController;