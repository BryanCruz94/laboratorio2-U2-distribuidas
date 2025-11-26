const express = require('express');
const app = express();
//PARA SQL
const { sequelize } = require('./models/database.js');
//PARA MONGO
const connectDB = require('./models/mongose.js');
connectDB();

// Middleware
app.use(express.json());

// Rutas
const userRoutes = require('./routes/userRoutes');
app.use('/api', userRoutes);

// Puerto
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});
