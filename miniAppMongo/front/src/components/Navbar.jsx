import React from "react";

export default function Navbar({ setPage }) {
  return (
    <nav className="bg-gray-900 text-white px-8 py-4 flex justify-between items-center shadow-md">
      <h1 className="text-2xl font-bold">🛒 Ecommerce</h1>

      <div className="flex gap-6 text-lg">
        <button onClick={() => setPage("clientes")} className="hover:text-blue-400">Clientes</button>
        <button onClick={() => setPage("productos")} className="hover:text-blue-400">Productos</button>
        <button onClick={() => setPage("pedidos")} className="hover:text-blue-400">Pedidos</button>
      </div>
    </nav>
  );
}
