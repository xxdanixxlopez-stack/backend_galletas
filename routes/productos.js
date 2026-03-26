
const express = require('express');
const router = express.Router();
const Producto = require('../models/Producto');

// CREATE: crear producto
router.post('/', async (req, res) => {
  try {
    const producto = await Producto.create(req.body);
    res.status(201).json(producto);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// READ: listar productos (con búsqueda opcional)
router.get('/', async (req, res) => {
  try {
    const { q, categoria, disponible } = req.query;

    const filtro = {};

    if (q) {
      filtro.nombre = { $regex: q, $options: 'i' }; // búsqueda por nombre
    }
    if (categoria) {
      filtro.categoria = categoria;
    }
    if (disponible !== undefined) {
      filtro.disponible = disponible === 'true';
    }

    const productos = await Producto.find(filtro).sort({ creadoEn: -1 });
    res.json(productos);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

// READ: detalle por id
router.get('/:id', async (req, res) => {
  try {
    const producto = await Producto.findById(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (e) {
    res.status(400).json({ error: "ID inválido" });
  }
});

// UPDATE: actualizar por id
router.put('/:id', async (req, res) => {
  try {
    const actualizado = await Producto.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!actualizado) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(actualizado);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

// DELETE: eliminar por id
router.delete('/:id', async (req, res) => {
  try {
    const eliminado = await Producto.findByIdAndDelete(req.params.id);
    if (!eliminado) return res.status(404).json({ error: "Producto no encontrado" });
    res.json({ mensaje: "Producto eliminado" });
  } catch (e) {
    res.status(400).json({ error: "ID inválido" });
  }
});

module.exports = router;