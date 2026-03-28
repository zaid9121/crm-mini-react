const express = require('express');
const cors = require('cors');
const customersRouter = require('./routes/customers');
const { auth, login, register } = require('./routes/auth');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/customers', customersRouter);
app.post('/api/auth/login', login);
app.post('/api/auth/register', register);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;