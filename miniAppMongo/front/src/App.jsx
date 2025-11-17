import { useState } from "react";
import Navbar from "./components/Navbar";
import Clientes from "./pages/Clientes";
import Productos from "./pages/Productos";
import Pedidos from "./pages/Pedidos";

function App() {
  const [page, setPage] = useState("clientes");

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar setPage={setPage} />

      {page === "clientes" && <Clientes />}
      {page === "productos" && <Productos />}
      {page === "pedidos" && <Pedidos />}
    </div>
  );
}

export default App;
