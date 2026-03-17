'use client';

import { useCarrito } from '../../contextos/CarritoContext';
import { useState } from 'react';
import Boton from './Boton';

export default function ModalLogin() {
  const { mostrarLogin, setMostrarLogin, iniciarSesion } = useCarrito();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const usuario = {
      id: 1,
      nombre: formData.email.split('@')[0],
      email: formData.email
    };
    
    iniciarSesion(usuario);
    setFormData({ email: '', password: '' });
  };

  if (!mostrarLogin) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl p-8 max-w-md w-full">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Iniciar Sesion</h2>
          <button 
            onClick={() => setMostrarLogin(false)}
            className="text-gray-500 hover:text-gray-700 text-2xl"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="tu@email.com"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Contraseña
            </label>
            <input
              type="password"
              required
              value={formData.password}
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              placeholder="••••••••"
            />
          </div>

          <Boton 
            type="submit" 
            variant="primary" 
            className="w-full py-3"
          >
            Iniciar Sesion
          </Boton>
        </form>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg">
          <p className="text-sm text-blue-700 text-center">
            💡 <strong>Demo:</strong> Usa cualquier email y contraseña para probar
          </p>
        </div>

        <div className="mt-4 text-center">
          <p className="text-sm text-gray-600">
            ¿No tienes cuenta?{' '}
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              Registrate aqui
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}