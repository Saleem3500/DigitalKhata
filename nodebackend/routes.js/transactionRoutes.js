const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');

// GET all transactions for a specific record
router.get('/record/:record_id', transactionController.getTransactionsByRecordId);
router.get('/', transactionController.getAllTransactions);
router.get('/:id', transactionController.getTransactionById);
router.post('/', transactionController.createTransaction);
router.put('/:id', transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;