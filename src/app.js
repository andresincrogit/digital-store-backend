const express = require('express');

const userRoutes = require('./routes/userRoutes');
const categoryRoutes = require('./routes/categoryRoutes');

const app = express();


app.use(express.json());

app.use('/v1/user', userRoutes);

app.use('/v1/category', categoryRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'ok',
    message: 'API Digital Store funcionando!'
  });
});

module.exports = app;
