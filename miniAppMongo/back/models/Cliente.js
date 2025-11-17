const mongoose = require("mongoose");

const ClienteSchema = new mongoose.Schema({
  nombre: String,
  email: String,
  registro_fecha: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Cliente", ClienteSchema);
