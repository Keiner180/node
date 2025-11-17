const express = require("express");
const router = express.Router();
const Pedido = require("../models/Pedido");


// Crear pedido
router.post("/", async (req, res) => {
  const pedido = await Pedido.create(req.body);
  res.json(pedido);
});

// Listar pedidos (con cliente y productos)
router.get("/", async (req, res) => {
  const pedidos = await Pedido.find()
    .populate("cliente_id")
    .populate("items.producto_id");

  res.json(pedidos);
});

// Obtener un pedido
router.get("/:id", async (req, res) => {
  const pedido = await Pedido.findById(req.params.id)
    .populate("cliente_id")
    .populate("items.producto_id");

  res.json(pedido);
});

// Actualizar pedido
router.put("/:id", async (req, res) => {
  const pedido = await Pedido.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(pedido);
});

// Eliminar pedido
router.delete("/:id", async (req, res) => {
  await Pedido.findByIdAndDelete(req.params.id);
  res.json({ mensaje: "Pedido eliminado" });
});

module.exports = router;
