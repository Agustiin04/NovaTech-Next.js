'use client';

import { useAuth } from '../../contextos/AuthContext';

export default function Perfil() {
  const { usuario } = useAuth();


  if (!usuario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-4">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl shadow-2xl p-10 text-center max-w-md w-full border border-white/20">
          <div className="text-7xl mb-6">✨</div>
          <h2 className="text-3xl font-bold text-white mb-4">¡Oh no!</h2>
          <p className="text-white/90 text-lg mb-8">Necesitas iniciar sesión para descubrir tu perfil</p>
          <a 
            href="/inicio-sesion" 
            className="bg-white text-purple-600 px-8 py-4 rounded-2xl hover:bg-gray-100 font-semibold text-lg transition-all duration-300 transform hover:scale-105 inline-block shadow-lg"
          >
            Desbloquear Mi Perfil
          </a>
        </div>
      </div>
    );
  }


  const datosUsuario = {
    compras: [
      { id: 1, producto: 'iPhone 15 Pro', fecha: '2024-01-15', estado: 'Entregado', precio: '$1,199', imagen: '📱' },
      { id: 2, producto: 'AirPods Pro', fecha: '2024-01-10', estado: 'Entregado', precio: '$249', imagen: '🎧' },
      { id: 3, producto: 'MacBook Air', fecha: '2024-01-05', estado: 'En camino', precio: '$1,099', imagen: '💻' }
    ],
    favoritos: [
      { id: 1, nombre: 'Samsung Galaxy S24', precio: '$899', imagen: '📱' },
      { id: 2, nombre: 'iPad Air', precio: '$599', imagen: '📟' },
      { id: 3, nombre: 'Apple Watch', precio: '$399', imagen: '⌚' },
      { id: 4, nombre: 'Sony Headphones', precio: '$299', imagen: '🎧' }
    ],
    reseñas: [
      { id: 1, producto: 'iPhone 15 Pro', rating: 5, comentario: 'Increíble velocidad y cámara espectacular. ¡Me encanta!', fecha: '2024-01-16' },
      { id: 2, producto: 'AirPods Pro', rating: 4, comentario: 'Sonido cristalino y cancelación de ruido excelente', fecha: '2024-01-12' }
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 py-8">
      <div className="max-w-7xl mx-auto px-4">
        
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-3xl shadow-2xl p-8 mb-8 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/5 rounded-full translate-y-12 -translate-x-12"></div>
          
          <div className="flex flex-col md:flex-row items-center md:items-start space-y-6 md:space-y-0 md:space-x-8 relative z-10">
            <div className="w-28 h-28 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white text-4xl font-bold border-4 border-white/30 shadow-2xl">
              {usuario.nombre?.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="text-center md:text-left flex-1">
              <h1 className="text-4xl font-bold mb-3">{usuario.nombre}</h1>
              <p className="text-blue-100 text-xl mb-6">{usuario.email}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/30">
                  <div className="text-2xl font-bold">{datosUsuario.compras.length}</div>
                  <div className="text-sm text-blue-100">Compras</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/30">
                  <div className="text-2xl font-bold">{datosUsuario.favoritos.length}</div>
                  <div className="text-sm text-blue-100">Favoritos</div>
                </div>
                <div className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-2xl border border-white/30">
                  <div className="text-2xl font-bold">{datosUsuario.reseñas.length}</div>
                  <div className="text-sm text-blue-100">Reseñas</div>
                </div>
              </div>
            </div>
          </div>
        </div>


        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                👤
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Mi Informacion</h2>
            </div>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Nombre completo</label>
                <input 
                  type="text" 
                  defaultValue={usuario.nombre}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Email</label>
                <input 
                  type="email" 
                  defaultValue={usuario.email}
                  className="w-full px-5 py-4 border-2 border-gray-200 rounded-2xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all duration-300"
                />
              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-4 rounded-2xl hover:from-blue-700 hover:to-cyan-700 font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg">
                💾 Guardar Cambios
              </button>
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                🛍️
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Compras Recientes</h2>
            </div>
            <div className="space-y-4">
              {datosUsuario.compras.map(compra => (
                <div key={compra.id} className="border-2 border-gray-100 rounded-2xl p-5 hover:border-green-300 hover:shadow-lg transition-all duration-300 group">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{compra.imagen}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg group-hover:text-green-600 transition-colors">{compra.producto}</h3>
                      <p className="text-gray-600 text-sm">{compra.fecha}</p>
                    </div>
                    <div className="text-right">
                      <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                        compra.estado === 'Entregado' ? 'bg-green-100 text-green-800 border border-green-200' :
                        'bg-orange-100 text-orange-800 border border-orange-200'
                      }`}>
                        {compra.estado}
                      </span>
                      <p className="text-xl font-bold text-gray-900 mt-2">{compra.precio}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-red-500 to-pink-500 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                ❤️
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Mis Favoritos</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {datosUsuario.favoritos.map(favorito => (
                <div key={favorito.id} className="border-2 border-gray-100 rounded-2xl p-5 hover:border-pink-300 hover:shadow-lg transition-all duration-300 group">
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl transform group-hover:scale-110 transition-transform">{favorito.imagen}</div>
                    <div className="flex-1">
                      <h3 className="font-semibold group-hover:text-pink-600 transition-colors">{favorito.nombre}</h3>
                      <p className="text-green-600 font-bold text-lg">{favorito.precio}</p>
                    </div>
                    <button className="text-2xl text-red-400 hover:text-red-600 transform hover:scale-125 transition-all duration-300">
                      ❤️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-8 border border-gray-100 hover:shadow-2xl transition-all duration-300">
            <div className="flex items-center mb-6">
              <div className="w-12 h-12 bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl flex items-center justify-center text-white text-xl mr-4">
                ⭐
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Mis Reseñas</h2>
            </div>
            <div className="space-y-5">
              {datosUsuario.reseñas.map(resena => (
                <div key={resena.id} className="border-2 border-gray-100 rounded-2xl p-5 hover:border-yellow-300 hover:shadow-lg transition-all duration-300">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="font-semibold text-lg">{resena.producto}</h3>
                    <div className="flex text-yellow-400 text-lg">
                      {'★'.repeat(resena.rating)}{'☆'.repeat(5 - resena.rating)}
                    </div>
                  </div>
                  <p className="text-gray-700 mb-3 leading-relaxed">"{resena.comentario}"</p>
                  <p className="text-sm text-gray-500">Publicado el {resena.fecha}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}