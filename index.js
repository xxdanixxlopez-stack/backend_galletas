require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Rutas
const paymentsRouter = require('./routes/payments');
const productosRouter = require('./routes/productos');

// Model
const Ubicacion = require('./models/Ubicacion');

app.use(express.json());
app.use(cors());

// Stripe
app.use('/api/payments', paymentsRouter);

// Productos (CRUD)
app.use('/api/productos', productosRouter);

// Ubicaciones (guardar)
app.post('/api/ubicaciones', async (req, res) => {
  try {
    const nueva = new Ubicacion(req.body);
    await nueva.save();
    res.status(201).json({ mensaje: "Guardado en la nube" });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// Conexión Mongo + server start
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    app.listen(process.env.PORT, () =>
      console.log(`Server en puerto ${process.env.PORT}`)
    );
  })
  .catch((err) => {
    console.error("Error conectando a MongoDB:", err.message);
  });