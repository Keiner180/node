import { useEffect, useState } from "react";
import api from "../api/api";
import Swal from "sweetalert2";
import CardProducto from "../components/CardProducto";

export default function Productos() {
  const [productos, setProductos] = useState([]);

  const cargarProductos = async () => {
    const data = await api.ProductosAPI.get();
    setProductos(data);
  };

  useEffect(() => {
    cargarProductos();
  }, []);

  const agregarProducto = () => {
    Swal.fire({
      title: "Agregar Producto",
      html: `
        <input id="nombre" class="swal2-input" placeholder="Nombre">
        <input id="precio" class="swal2-input" placeholder="Precio" type="number">
        <input id="stock" class="swal2-input" placeholder="Stock" type="number">
      `,
      confirmButtonText: "Guardar",
      showCancelButton: true,
    }).then(async (result) => {
      if (result.isConfirmed) {
        const nuevo = {
          nombre: document.getElementById("nombre").value,
          precio: Number(document.getElementById("precio").value),
          stock: Number(document.getElementById("stock").value),
          activo: true,
          etiquetas: ["nuevo"]
        };

        try {
          await api.ProductosAPI.create(nuevo);
          Swal.fire("Guardado", "Producto creado con éxito", "success");
          cargarProductos();
        } catch (err) {
          Swal.fire("Error", "Ocurrió un error al crear el producto", "error");
        }
      }
    });
  };

  return (
    <div className="px-8 py-6">
      <div className="flex justify-between items-center mb-5">
        <h1 className="text-3xl font-bold">Productos</h1>
        <button
          onClick={agregarProducto}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800"
        >
          + Agregar
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {productos.map(p => (
          <CardProducto key={p._id} p={p} />
        ))}
      </div>
    </div>
  );
}
