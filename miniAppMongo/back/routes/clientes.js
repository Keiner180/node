const express = require("express");
const router = express.Router();
const Cliente = require("../models/Cliente");

// Obtener todos
router.get("/", async (req, res) => {
  const clientes = await Cliente.find();
  res.json(clientes);
});

// Crear
router.post("/", async (req, res) => {
  const nuevo = new Cliente(req.body);
  await nuevo.save();
  res.json(nuevo);
});

module.exports = router;
