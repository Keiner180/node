import { useEffect, useState } from "react";
import api from "../api/api";

export default function Pedidos() {
  const [pedidos, setPedidos] = useState([]);

  useEffect(() => {
    api.PedidosAPI.get().then((data) => setPedidos(data));
  }, []);

  return (
    <div className="px-8 py-6">
      <h1 className="text-3xl font-bold mb-4">Pedidos</h1>

      {pedidos.map((p) => (
        <div
          key={p._id}
          className="bg-white rounded-xl shadow-lg p-5 mb-4 border border-gray-200"
        >
          <p><strong>Cliente:</strong> {p.cliente_id?.nombre || "Sin nombre"}</p>
          <p><strong>Fecha:</strong> {new Date(p.fecha_pedido).toLocaleDateString()}</p>
          <p><strong>Total:</strong> ${p.total}</p>

          <h3 className="mt-3 font-semibold">Items:</h3>
          <ul className="list-disc ml-5">
            {p.items.map((i, idx) => (
              <li key={idx}>
                {i.producto_id?.nombre} (x{i.cantidad}) → ${i.subtotal}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
