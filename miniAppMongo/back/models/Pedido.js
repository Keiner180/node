const mongoose = require("mongoose");
const { Schema } = mongoose;

const PedidoSchema = new Schema({
  cliente_id: { type: Schema.Types.ObjectId, ref: "Cliente" },
  fecha_pedido: Date,
  estado: String,
  total: Number,
  items: [
    {
      producto_id: { type: Schema.Types.ObjectId, ref: "Producto" },
      cantidad: Number,
      subtotal: Number
    }
  ]
});

module.exports = mongoose.model("Pedido", PedidoSchema);
