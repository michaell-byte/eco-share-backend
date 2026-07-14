//eco share backend api
const express = require('express');
const cors = require('cors');

const app = express();

// import routes
const authRoutes =
require('./routes/authRoutes');

const itemRoutes =
require('./routes/itemRoutes');

const rentalRoutes =
require('./routes/rentalRoutes');

// import error handler
const errorHandler =
require('./middleware/errorMiddleware');

// middleware json
app.use(cors());
app.use(express.json());

// routes
app.use('/api/auth', authRoutes);

app.use('/api/items', itemRoutes);

app.use('/api/rentals', rentalRoutes);

// error middleware
app.use(errorHandler);

module.exports = app;