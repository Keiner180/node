import Swal from "sweetalert2";

const BASE_URL = "http://localhost:4000/api";

/* --------------------------- CLIENTES --------------------------- */
export const ClientesAPI = {
  get: async () => {
    try {
      const res = await fetch(`${BASE_URL}/clientes`);
      return await res.json();
    } catch (error) {
      Swal.fire("Error", "No se pudieron cargar los clientes", "error");
      return [];
    }
  },

  create: async (cliente) => {
    try {
      const res = await fetch(`${BASE_URL}/clientes`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente),
      });
      const data = await res.json();
      Swal.fire("Éxito", "Cliente creado correctamente", "success");
      return data;
    } catch (error) {
      Swal.fire("Error", "No se pudo crear el cliente", "error");
    }
  },

  update: async (id, cliente) => {
    try {
      const res = await fetch(`${BASE_URL}/clientes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cliente),
      });
      const data = await res.json();
      Swal.fire("Actualizado", "Cliente actualizado", "success");
      return data;
    } catch (error) {
      Swal.fire("Error", "No se pudo actualizar el cliente", "error");
    }
  },

  delete: async (id) => {
    try {
      await fetch(`${BASE_URL}/clientes/${id}`, { method: "DELETE" });
      Swal.fire("Eliminado", "Cliente eliminado correctamente", "success");
    } catch (error) {
      Swal.fire("Error", "No se pudo eliminar el cliente", "error");
    }
  },
};

/* --------------------------- PRODUCTOS --------------------------- */
export const ProductosAPI = {
  get: async () => {
    try {
      const res = await fetch(`${BASE_URL}/productos`);
      return await res.json();
    } catch (error) {
      Swal.fire("Error", "No se pudieron cargar los productos", "error");
      return [];
    }
  },

  create: async (producto) => {
    try {
      const res = await fetch(`${BASE_URL}/productos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
      });
      const data = await res.json();
      Swal.fire("Éxito", "Producto creado", "success");
      return data;
    } catch (error) {
      Swal.fire("Error", "No se pudo crear el producto", "error");
    }
  },

  update: async (id, producto) => {
    try {
      const res = await fetch(`${BASE_URL}/productos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(producto),
      });
      const data = await res.json();
      Swal.fire("Actualizado", "Producto actualizado", "success");
      return data;
    } catch (error) {
      Swal.fire("Error", "No se pudo actualizar el producto", "error");
    }
  },

  delete: async (id) => {
    try {
      await fetch(`${BASE_URL}/productos/${id}`, { method: "DELETE" });
      Swal.fire("Eliminado", "Producto eliminado", "success");
    } catch (error) {
      Swal.fire("Error", "No se pudo eliminar el producto", "error");
    }
  },
};

/* --------------------------- PEDIDOS --------------------------- */
export const PedidosAPI = {
  get: async () => {
    try {
      const res = await fetch(`${BASE_URL}/pedidos`);
      return await res.json();
    } catch (error) {
      Swal.fire("Error", "No se pudieron cargar los pedidos", "error");
      return [];
    }
  },

  create: async (pedido) => {
    try {
      const res = await fetch(`${BASE_URL}/pedidos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido),
      });
      const data = await res.json();
      Swal.fire("Éxito", "Pedido registrado", "success");
      return data;
    } catch (error) {
      Swal.fire("Error", "No se pudo registrar el pedido", "error");
    }
  },

  update: async (id, pedido) => {
    try {
      const res = await fetch(`${BASE_URL}/pedidos/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pedido),
      });
      const data = await res.json();
      Swal.fire("Actualizado", "Pedido actualizado", "success");
      return data;
    } catch (error) {
      Swal.fire("Error", "No se pudo actualizar el pedido", "error");
    }
  },

  delete: async (id) => {
    try {
      await fetch(`${BASE_URL}/pedidos/${id}`, { method: "DELETE" });
      Swal.fire("Eliminado", "Pedido eliminado correctamente", "success");
    } catch (error) {
      Swal.fire("Error", "No se pudo eliminar el pedido", "error");
    }
  },
};

/* ---------------------- EXPORTACIÓN GLOBAL ---------------------- */
export default {
  ClientesAPI,
  ProductosAPI,
  PedidosAPI,
};
