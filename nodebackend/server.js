const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/records', require('./routes.js/recordRoutes'));
app.use('/api/transactions', require('./routes.js/transactionRoutes'));

// Default route
app.get('/', (req, res) => {
    res.json({ message: 'API is working!' });
});

// Start server - Listen on all network interfaces for mobile access
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log(`Network access: http://192.168.100.192:${PORT}`);
});