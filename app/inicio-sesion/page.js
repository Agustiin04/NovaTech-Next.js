'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '../../contextos/AuthContext';
import Boton from '../../componentes/UI/Boton';

export default function InicioSesion() {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [errores, setErrores] = useState({});
  const [cargando, setCargando] = useState(false);
  const { iniciarSesion } = useAuth();
  const router = useRouter();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    if (errores[name]) {
      setErrores(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validarFormulario = () => {
    const nuevosErrores = {};

    if (!formData.email) {
      nuevosErrores.email = 'El email es requerido';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      nuevosErrores.email = 'El email no es válido';
    }

    if (!formData.password) {
      nuevosErrores.password = 'La contraseña es requerida';
    } else if (formData.password.length < 6) {
      nuevosErrores.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validarFormulario()) return;

    setCargando(true);
    
    const resultado = iniciarSesion(formData.email, formData.password);
    
    if (resultado.exito) {
      router.push('/perfil');
    } else {
      setErrores({ general: resultado.mensaje });
    }
    
    setCargando(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8 flex items-center justify-center">
      <div className="max-w-md w-full mx-4">
        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-center">
            <h1 className="text-3xl font-bold text-white mb-2">Bienvenido de nuevo</h1>
            <p className="text-blue-100">Ingresa a tu cuenta</p>
          </div>

          <form onSubmit={handleSubmit} className="p-8">
            {errores.general && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-xl mb-6">
                {errores.general}
              </div>
            )}

            <div className="mb-6">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                📧 Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition ${
                  errores.email 
                    ? 'border-red-500 focus:ring-red-200' 
                    : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                }`}
                placeholder="tu@email.com"
              />
              {errores.email && (
                <p className="text-red-500 text-sm mt-1">{errores.email}</p>
              )}
            </div>

            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                🔒 Contraseña
              </label>
              <input
                type="password"
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 transition ${
                  errores.password 
                    ? 'border-red-500 focus:ring-red-200' 
                    : 'border-gray-300 focus:ring-blue-200 focus:border-blue-500'
                }`}
                placeholder="••••••••"
              />
              {errores.password && (
                <p className="text-red-500 text-sm mt-1">{errores.password}</p>
              )}
            </div>

            <Boton
              type="submit"
              variant="primary"
              className="w-full py-4 text-lg"
              disabled={cargando}
            >
              {cargando ? '⏳ Iniciando sesión...' : '🚀 Iniciar Sesión'}
            </Boton>

            <div className="text-center mt-6 space-y-3">
              <p className="text-gray-600">
                ¿No tienes cuenta?{' '}
                <Link href="/registro" className="text-blue-600 hover:text-blue-700 font-semibold">
                  Registrate aqui
                </Link>
              </p>

              <div className="bg-gray-50 p-4 rounded-xl mt-4">
                <p className="text-sm text-gray-600 font-semibold mb-2">Credenciales de prueba:</p>
                <div className="text-xs text-gray-500 space-y-1">
                  <p><strong>Admin:</strong> admin@tienda.com / admin123</p>
                  <p><strong>Usuario:</strong> usuario@tienda.com / user123</p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}