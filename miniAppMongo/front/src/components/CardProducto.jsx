export default function CardProducto({ p }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-5 hover:shadow-2xl transition">
      <h2 className="text-xl font-bold">{p.nombre}</h2>
      <p className="text-gray-600">Precio: <b>${p.precio}</b></p>
      <p className={`font-semibold ${p.stock > 0 ? "text-green-600" : "text-red-600"}`}>
        Stock: {p.stock}
      </p>

      <p className="mt-2">
        {p.etiquetas?.map((tag, i) => (
          <span key={i} className="bg-blue-100 text-blue-600 px-2 py-1 rounded-lg text-sm mr-2">
            #{tag}
          </span>
        ))}
      </p>
    </div>
  );
}
