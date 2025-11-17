const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb://localhost:27017/EcommerceDB")
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.log("Error al conectar:", err));

// Rutas
app.use("/api/clientes", require("./routes/clientes"));
app.use("/api/productos", require("./routes/productos"));
app.use("/api/pedidos", require("./routes/pedidos"));

app.listen(4000, () => {
  console.log("Servidor corriendo en http://localhost:4000");
});
