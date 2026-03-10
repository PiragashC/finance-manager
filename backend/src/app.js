const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Default welcome route
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Import and use routes
app.use('/api/auth', require('./modules/auth/auth.routes'));
app.use('/api/categories', require('./modules/categories/category.routes'));
app.use('/api/transactions', require('./modules/transactions/transaction.routes'));
app.use('/api/budgets', require('./modules/budgets/budget.routes'));
app.use('/api/dashboard', require('./modules/dashboard/dashboard.routes'));

// Error handling middlewwares
app.use(notFound);
app.use(errorHandler);

module.exports = app;
