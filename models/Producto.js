const mongoose = require('mongoose');

const productoSchema = new mongoose.Schema({
  nombre: { type: String, required: true, trim: true },
  descripcion: { type: String, default: "" },

  // Ej: "Caja 6 piezas", "Bolsa 250g", etc.
  presentacion: { type: String, default: "" },

  // Precio de venta
  precio: { type: Number, required: true, min: 0 },

  // Arrays para mostrar en detalle
  ingredientes: { type: [String], default: [] },
  alergenos: { type: [String], default: [] },

  categoria: { type: String, default: "General" },

  // Disponibilidad
  stock: { type: Number, default: 0, min: 0 },
  disponible: { type: Boolean, default: true },

  // URL o nombre de archivo
  imagenUrl: { type: String, default: "" },

  creadoEn: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Producto', productoSchema);