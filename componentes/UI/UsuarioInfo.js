'use client';

import { useCarrito } from '../../contextos/CarritoContext';

export default function UsuarioInfo() {
  const { usuario, cerrarSesion, setMostrarLogin } = useCarrito();

  if (usuario) {
    return (
      <div className="flex items-center gap-4">
        <span>Hola, {usuario.nombre}</span>
        <button 
          onClick={cerrarSesion}
          className="bg-white text-blue-600 px-3 py-1 rounded hover:bg-gray-100"
        >
          Cerrar Sesion
        </button>
      </div>
    );
  }

  return (
    <button 
      onClick={() => setMostrarLogin(true)}
      className="bg-white text-blue-600 px-4 py-2 rounded hover:bg-gray-100"
    >
      Iniciar Sesion
    </button>
  );
}