import { useState } from "react";
import { TrashIcon, PencilIcon, CheckIcon } from "@heroicons/react/16/solid";

export default function TodoItem({ usuario, editarUsuario, eliminarUsuario }) {
  const [editando, setEditando] = useState(false);
  const [nuevoNombre, setNuevoNombre] = useState(usuario.nombre);

  const guardarEdicion = () => {
    if (nuevoNombre.trim()) {
      editarUsuario(usuario.id, nuevoNombre.trim());
      setEditando(false);
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-white shadow rounded-md">
      {editando ? (
        <input
          type="text"
          className="flex-1 p-1 border rounded"
          value={nuevoNombre}
          onChange={(e) => setNuevoNombre(e.target.value)}
        />
      ) : (
        <span className="flex-1 text-gray-800">{usuario.nombre}</span>
      )}

      <div className="flex items-center gap-2">
        {editando ? (
          <button onClick={guardarEdicion}>
            <CheckIcon className="w-5 h-5 text-green-500 hover:text-green-700" />
          </button>
        ) : (
          <button onClick={() => setEditando(true)}>
            <PencilIcon className="w-5 h-5 text-gray-400 hover:text-blue-500" />
          </button>
        )}

        <button onClick={() => eliminarUsuario(usuario.id)}>
          <TrashIcon className="w-5 h-5 text-gray-400 hover:text-red-500" />
        </button>
      </div>
    </div>
  );
}
