'use client';
import Link from 'next/link';
import { useState } from 'react';
import { FiMenu, FiX, FiShoppingCart, FiUser, FiSettings } from 'react-icons/fi';
import { useAuth } from '../contextos/AuthContext';
import Boton from './UI/Boton';

export default function Header() {
  const [menuAbierto, setMenuAbierto] = useState(false);
  const { usuario, cerrarSesion, esAdmin } = useAuth();

  return (
    <header className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-3">
        <div className="flex justify-between items-center">

          <Link href="/" className="flex items-center space-x-2">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-2 rounded-lg">
              <span className="text-white text-2xl">🛍️</span>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                NovaTech
              </h1>
              <p className="text-xs text-gray-500 -mt-1">Tecnologia de vanguardia</p>
            </div>
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link href="/productos" className="text-gray-700 hover:text-blue-600 transition font-medium">
              Productos
            </Link>
            
            {usuario ? (
              <div className="flex items-center space-x-4">
                {esAdmin() && (
                  <Link href="/admin/productos" className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition">
                    <FiSettings className="w-5 h-5" />
                    <span>Admin</span>
                  </Link>
                )}
                <Link href="/perfil" className="flex items-center space-x-1 text-gray-700 hover:text-purple-500 transition">
                  <FiUser className="w-5 h-5" />
                  <span>{usuario.nombre}</span>
                </Link>
                <Boton 
                  variant="danger" 
                  onClick={cerrarSesion}
                  className="text-sm"
                >
                  Cerrar Sesion
                </Boton>
              </div>
            ) : (
              <div className="flex space-x-4">
                <Link href="/inicio-sesion">
                  <Boton variant="primary" className="text-sm">
                    Iniciar Sesión
                  </Boton>
                </Link>
                <Link href="/registro">
                  <Boton variant="success" className="text-sm">
                    Registrarse
                  </Boton>
                </Link>
              </div>
            )}
          </nav>

          <button 
            className="md:hidden text-gray-700"
            onClick={() => setMenuAbierto(!menuAbierto)}
          >
            {menuAbierto ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>

        {menuAbierto && (
          <div className="md:hidden mt-4 bg-white border border-gray-200 rounded-lg shadow-lg p-4">
            <div className="flex flex-col space-y-4">
              <Link href="/productos" className="text-gray-700 hover:text-blue-600 transition">
                Productos
              </Link>
              {usuario ? (
                <>
                  {esAdmin() && (
                    <Link href="/admin/productos" className="text-gray-700 hover:text-orange-500 transition">
                      Panel Admin
                    </Link>
                  )}
                  <Link href="/perfil" className="text-gray-700 hover:text-purple-500 transition">
                    Mi Perfil
                  </Link>
                  <button 
                    onClick={cerrarSesion}
                    className="text-red-600 text-left font-medium"
                  >
                    Cerrar Sesion
                  </button>
                </>
              ) : (
                <div className="border-t pt-4 flex flex-col space-y-3">
                  <Link href="/inicio-sesion" className="text-blue-600 font-medium">
                    Iniciar Sesion
                  </Link>
                  <Link href="/registro" className="text-green-600 font-medium">
                    Registrarse
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}