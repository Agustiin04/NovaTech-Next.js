'use client';

import { useAuth } from '../hooks/useAuth';

export default function SeccionUsuario() {
  const { usuario, cerrarSesion, esAdministrador } = useAuth(); // Cambiar de esAdmin a esAdministrador

  if (usuario) {
    return (
      <div className="flex items-center space-x-4">
        
        {/* Si es admin, mostrar enlace al panel */}
        {esAdministrador && ( // Cambiar de esAdmin() a esAdministrador
          <a 
            href="/admin" 
            className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 font-medium transition-colors shadow-md"
          >
            🛠️ Admin
          </a>
        )}

        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-semibold">
            {usuario.nombre?.charAt(0).toUpperCase() || 'U'}
          </div>
          <span className="text-gray-700 font-medium">
            Hola, {usuario.nombre || 'Usuario'}
          </span>
        </div>
        
        <a 
          href="/perfil" 
          className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
        >
          Mi Perfil
        </a>
        
        <button 
          onClick={cerrarSesion}
          className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-medium transition-colors"
        >
          Cerrar Sesión
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center space-x-4">
      <a 
        href="/inicio-sesion" 
        className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
      >
        Iniciar Sesión
      </a>
      <a 
        href="/registro" 
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 font-medium transition-colors shadow-md"
      >
        Crear Cuenta
      </a>
    </div>
  );
}