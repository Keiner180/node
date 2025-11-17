const mongoose = require("mongoose");

const ProductoSchema = new mongoose.Schema({
  nombre: String,
  precio: Number,
  stock: {
    type: Number,
    min: 0 
  },
  activo: Boolean,
  etiquetas: [String]
});

module.exports = mongoose.model("Producto", ProductoSchema);
