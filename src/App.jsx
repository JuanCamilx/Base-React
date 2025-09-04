import { useState } from "react";
import TodoItem from "./todoitem"; // Importamos el componente de usuario

export default function App() {
  const [usuarios, setUsuarios] = useState([
    { id: 1, nombre: "Juan" },
    { id: 2, nombre: "Camilo" },
    { id: 3, nombre: "María" },
  ]);

  const [nuevoUsuario, setNuevoUsuario] = useState("");

  // Crear usuario
  const agregarUsuario = () => {
    if (nuevoUsuario.trim() === "") return;
    const nuevo = {
      id: Date.now(),
      nombre: nuevoUsuario.trim(),
    };
    setUsuarios([...usuarios, nuevo]);
    setNuevoUsuario(""); // limpiar input
  };

  // Editar usuario
  const editarUsuario = (id, nuevoNombre) => {
    setUsuarios(
      usuarios.map((u) => (u.id === id ? { ...u, nombre: nuevoNombre } : u))
    );
  };

  // Eliminar usuario
  const eliminarUsuario = (id) => {
    setUsuarios(usuarios.filter((u) => u.id !== id));
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-10 bg-gray-100">
      <h1 className="text-2xl font-bold mb-6">Lista de Usuarios</h1>

      {/* Input para crear usuario */}
      <div className="flex gap-2 mb-6 w-full max-w-md">
        <input
          type="text"
          value={nuevoUsuario}
          onChange={(e) => setNuevoUsuario(e.target.value)}
          placeholder="Nuevo usuario"
          className="flex-1 p-2 border rounded"
        />
        <button
          onClick={agregarUsuario}
          className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
        >
          Agregar
        </button>
      </div>

      {/* Lista de usuarios */}
      <div className="flex flex-col gap-3 w-full max-w-md">
        {usuarios.map((usuario) => (
          <TodoItem
            key={usuario.id}
            usuario={usuario}
            editarUsuario={editarUsuario}
            eliminarUsuario={eliminarUsuario}
          />
        ))}
      </div>
    </div>
  );
}
