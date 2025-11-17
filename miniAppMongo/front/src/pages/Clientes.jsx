import { useEffect, useState } from "react";
import api from "../api/api";

export default function Clientes() {
  const [clientes, setClientes] = useState([]);

  useEffect(() => {
    api.ClientesAPI.get().then(data => setClientes(data));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Clientes</h1>
      {clientes.map(c => (
        <p key={c._id}>{c.nombre} - {c.email}</p>
      ))}
    </div>
  );
}
