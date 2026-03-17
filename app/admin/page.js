'use client';

import { useAuth } from '../../hooks/useAuth';
import { useProductos } from '../../hooks/useProductos';
import { useState, useEffect } from 'react';

// Función para obtener el emoji correspondiente a la imagen
const obtenerEmojiDeImagen = (imagenPath) => {
  const emojiMap = {
    '/images/mba_15_m3_2024_hero.png': '💻',
    '/images/iphone_15_pro.png': '📱',
    '/images/apple-ipad-pro.png': '📟',
    '/images/apple-watch-series-9.png': '⌚',
    '/images/airpods-Pro-2nd-gen.png': '🎧',
    '/images/MacBook-pro-16.png': '💻',
    '/images/Samsung-GalaxyS24-Ultra-png.png': '📱',
    '/images/PlayStation5.png': '🎮',
    '/images/Nintendo-Switch-OLED.png': '🎮',
    '/images/Samsung-Galaxy-Tab-s9.png': '📟'
  };
  
  if (imagenPath.length <= 3) return imagenPath;
  return emojiMap[imagenPath] || '📦';
};

export default function Admin() {
  const { usuario, esAdministrador } = useAuth();
  const { 
    productos, 
    cargando: cargandoProductos, 
    agregarProducto, 
    editarProducto, 
    eliminarProducto,
    resetearProductos 
  } = useProductos();
  
  const [productoEditando, setProductoEditando] = useState(null);
  const [mostrarFormulario, setMostrarFormulario] = useState(false);
  const [seccionActiva, setSeccionActiva] = useState('productos');
  const [busqueda, setBusqueda] = useState('');

  if (!usuario || !esAdministrador) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-10 text-center max-w-md w-full border border-gray-200">
          <div className="text-7xl mb-6">🔒</div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Acceso Restringido</h2>
          <p className="text-gray-600 text-lg mb-8">Solo disponible para administradores</p>
          <a 
            href="/" 
            className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl hover:from-blue-700 hover:to-purple-700 font-semibold text-lg transition-all duration-300 inline-block shadow-lg"
          >
            Volver al Inicio
          </a>
        </div>
      </div>
    );
  }

  const productosFiltrados = productos.filter(producto =>
    producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
    producto.categoria.toLowerCase().includes(busqueda.toLowerCase())
  );

  const estadisticas = {
    totalProductos: productos.length,
    productosStockBajo: productos.filter(p => p.stock < 5).length,
    productosDestacados: productos.filter(p => p.rating >= 4.5).length,
    productosOferta: productos.filter(p => p.oferta).length,
    valorInventario: productos.reduce((total, p) => total + (p.precio * p.stock), 0),
    categoriasUnicas: [...new Set(productos.map(p => p.categoria))].length
  };


  const handleAgregarProducto = async (nuevoProducto) => {
    try {
      await agregarProducto(nuevoProducto);
      setMostrarFormulario(false);
      alert('✅ Producto agregado correctamente');
    } catch (error) {
      alert('❌ Error al agregar producto');
    }
  };

  const handleEditarProducto = async (productoActualizado) => {
    try {
      await editarProducto(productoActualizado.id, productoActualizado);
      setMostrarFormulario(false);
      setProductoEditando(null);
      alert('✅ Producto actualizado correctamente');
    } catch (error) {
      alert('❌ Error al editar producto');
    }
  };

  const handleEliminarProducto = async (id) => {
    if (window.confirm('¿Estás seguro de eliminar este producto?')) {
      try {
        await eliminarProducto(id);
        alert('✅ Producto eliminado correctamente');
      } catch (error) {
        alert('❌ Error al eliminar producto');
      }
    }
  };

  const abrirFormulario = (producto = null) => {
    setProductoEditando(producto);
    setMostrarFormulario(true);
  };

  if (cargandoProductos) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Cargando panel de administracion...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
    <div className="bg-white shadow-2xl border-b">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center space-x-4 mb-4 lg:mb-0">
              <div className="w-14 h-14 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg">
                ⚡
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Panel de Control</h1>
                <p className="text-gray-600">Administrador: <span className="font-semibold text-blue-600">{usuario.nombre}</span></p>
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <button 
                onClick={() => abrirFormulario()}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center space-x-2"
              >
                <span className="text-lg">➕</span>
                <span>Nuevo Producto</span>
              </button>
              <button 
                onClick={() => {
                  resetearProductos();
                  alert('Productos reseteados a los originales');
                }}
                className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
              >
                <span>🔄</span>
                <span>Resetear Productos</span>
              </button>
              <a 
                href="/productos"
                className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2"
              >
                <span>🏪</span>
                <span>Ver Tienda</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-3xl text-blue-600 mb-3">📦</div>
            <div className="text-2xl font-bold text-gray-900">{estadisticas.totalProductos}</div>
            <div className="text-gray-600 text-sm">Productos Totales</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-3xl text-orange-500 mb-3">⚠️</div>
            <div className="text-2xl font-bold text-gray-900">{estadisticas.productosStockBajo}</div>
            <div className="text-gray-600 text-sm">Stock Bajo</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-3xl text-yellow-500 mb-3">⭐</div>
            <div className="text-2xl font-bold text-gray-900">{estadisticas.productosDestacados}</div>
            <div className="text-gray-600 text-sm">Destacados</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-3xl text-red-500 mb-3">🔥</div>
            <div className="text-2xl font-bold text-gray-900">{estadisticas.productosOferta}</div>
            <div className="text-gray-600 text-sm">En Oferta</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-3xl text-green-600 mb-3">💰</div>
            <div className="text-2xl font-bold text-gray-900">${(estadisticas.valorInventario / 1000).toFixed(1)}K</div>
            <div className="text-gray-600 text-sm">Valor Inventario</div>
          </div>
          <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-xl transition-all duration-300">
            <div className="text-3xl text-purple-600 mb-3">🏷️</div>
            <div className="text-2xl font-bold text-gray-900">{estadisticas.categoriasUnicas}</div>
            <div className="text-gray-600 text-sm">Categorías</div>
          </div>
        </div>


        <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">

            <div className="flex flex-wrap gap-2">
              {[
                { id: 'productos', icon: '📦', label: 'Productos', activo: true },
                { id: 'pedidos', icon: '📋', label: 'Pedidos' },
                { id: 'usuarios', icon: '👥', label: 'Usuarios' },
                { id: 'analiticas', icon: '📊', label: 'Analíticas' },
                { id: 'configuracion', icon: '⚙️', label: 'Configuración' }
              ].map(seccion => (
                <button
                  key={seccion.id}
                  onClick={() => setSeccionActiva(seccion.id)}
                  className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 flex items-center space-x-2 ${
                    seccionActiva === seccion.id 
                    ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-lg transform scale-105' 
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span>{seccion.icon}</span>
                  <span>{seccion.label}</span>
                </button>
              ))}
            </div>

            <div className="relative">
              <input 
                type="text" 
                placeholder="Buscar productos..." 
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                className="bg-gray-50 border border-gray-300 rounded-xl pl-10 pr-4 py-3 w-80 text-gray-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all"
              />
              <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-lg">🔍</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
          {seccionActiva === 'productos' && (
            <div>
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Gestion de Productos</h2>
                  <p className="text-gray-600">
                    {busqueda ? `${productosFiltrados.length} productos encontrados` : `${productos.length} productos en total`}
                  </p>
                </div>
                <div className="flex items-center space-x-4 mt-4 lg:mt-0">
                  <span className="text-sm text-gray-500">
                    Stock bajo: <span className="text-orange-500 font-semibold">{estadisticas.productosStockBajo}</span>
                  </span>
                  <span className="text-sm text-gray-500">
                    Ofertas: <span className="text-red-500 font-semibold">{estadisticas.productosOferta}</span>
                  </span>
                </div>
              </div>
              
              <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-6">
                {productosFiltrados.map(producto => (
                  <div key={producto.id} className="bg-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group">
                    <div className="flex justify-between items-start mb-4">
                      <div className="text-5xl transform group-hover:scale-110 transition-transform duration-300">
                        {obtenerEmojiDeImagen(producto.imagen)}
                      </div>
                      <div className="flex space-x-2">
                        <button 
                          onClick={() => abrirFormulario(producto)}
                          className="bg-blue-500 hover:bg-blue-600 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-md"
                          title="Editar producto"
                        >
                          ✏️
                        </button>
                        <button 
                          onClick={() => handleEliminarProducto(producto.id)}
                          className="bg-red-500 hover:bg-red-600 w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-md"
                          title="Eliminar producto"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    
                    <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">
                      {producto.nombre}
                    </h3>
                    
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{producto.descripcion}</p>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Precio:</span>
                        <div className="text-right">
                          <span className="text-green-600 font-bold text-lg">${producto.precio}</span>
                          {producto.precioOriginal && (
                            <span className="text-red-500 line-through text-sm ml-2">${producto.precioOriginal}</span>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Stock:</span>
                        <span className={`font-semibold ${
                          producto.stock < 3 ? 'text-red-500' : 
                          producto.stock < 10 ? 'text-orange-500' : 
                          'text-green-600'
                        }`}>
                          {producto.stock} unidades
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Categoría:</span>
                        <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                          {producto.categoria}
                        </span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Rating:</span>
                        <span className="flex items-center space-x-1">
                          <span className="text-yellow-500">⭐</span>
                          <span className="font-semibold">{producto.rating}</span>
                          <span className="text-gray-500 text-sm">({producto.resenas})</span>
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Estado:</span>
                        <div className="flex space-x-2">
                          {producto.oferta && (
                            <span className="bg-red-100 text-red-800 px-2 py-1 rounded-full text-xs font-medium">
                              🔥 Oferta
                            </span>
                          )}
                          {producto.rating >= 4.5 && (
                            <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-xs font-medium">
                              ⭐ Destacado
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {productosFiltrados.length === 0 && (
                <div className="text-center py-12">
                  <div className="text-6xl mb-4">😔</div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-2">
                    {busqueda ? 'No se encontraron productos' : 'No hay productos'}
                  </h3>
                  <p className="text-gray-600 mb-6">
                    {busqueda 
                      ? `No hay productos que coincidan con "${busqueda}"`
                      : 'Comienza agregando tu primer producto'
                    }
                  </p>
                  {!busqueda && (
                    <button 
                      onClick={() => abrirFormulario()}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-green-600 hover:to-emerald-700 transition-all duration-300"
                    >
                      ➕ Agregar Primer Producto
                    </button>
                  )}
                </div>
              )}
            </div>
          )}

          {seccionActiva !== 'productos' && (
            <div className="text-center py-16">
              <div className="text-8xl mb-6 opacity-50">
                {seccionActiva === 'pedidos' && '📋'}
                {seccionActiva === 'usuarios' && '👥'}
                {seccionActiva === 'analiticas' && '📊'}
                {seccionActiva === 'configuracion' && '⚙️'}
              </div>
              <h3 className="text-2xl font-bold text-gray-700 mb-4">
                {seccionActiva === 'pedidos' && 'Gestión de Pedidos'}
                {seccionActiva === 'usuarios' && 'Gestión de Usuarios'}
                {seccionActiva === 'analiticas' && 'Analíticas y Reportes'}
                {seccionActiva === 'configuracion' && 'Configuración del Sistema'}
              </h3>
              <p className="text-gray-500 text-lg max-w-md mx-auto">
                Esta seccion estara disponible en la proxima actualizacion.
              </p>
            </div>
          )}
        </div>
      </div>

      {mostrarFormulario && (
        <FormularioProducto
          producto={productoEditando}
          onGuardar={productoEditando ? handleEditarProducto : handleAgregarProducto}
          onCancelar={() => {
            setMostrarFormulario(false);
            setProductoEditando(null);
          }}
        />
      )}
    </div>
  );
}


function FormularioProducto({ producto, onGuardar, onCancelar }) {
  const [formData, setFormData] = useState({
    nombre: producto?.nombre || '',
    descripcion: producto?.descripcion || '',
    precio: producto?.precio || '',
    precioOriginal: producto?.precioOriginal || '',
    categoria: producto?.categoria || 'Smartphones',
    stock: producto?.stock || '',
    imagen: producto?.imagen || '📱',
    oferta: producto?.oferta || false,
    rating: producto?.rating || '4.0',
    resenas: producto?.resenas || 0
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const datosEnviar = {
      ...formData,
      precio: Number(formData.precio),
      precioOriginal: formData.precioOriginal ? Number(formData.precioOriginal) : null,
      stock: Number(formData.stock),
      resenas: Number(formData.resenas),
      id: producto?.id
    };

    onGuardar(datosEnviar);
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const emojis = ['📱', '💻', '📟', '⌚', '🎧', '🖥️', '📸', '🎮', '🔌', '💾'];

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl p-8 max-w-2xl w-full border border-gray-300 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">
            {producto ? '✏️ Editar Producto' : '➕ Nuevo Producto'}
          </h2>
          <button
            onClick={onCancelar}
            className="text-gray-500 hover:text-gray-700 text-2xl bg-gray-100 w-8 h-8 rounded-full flex items-center justify-center"
          >
            ×
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Nombre del Producto</label>
              <input
                type="text"
                name="nombre"
                value={formData.nombre}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all placeholder-gray-400"
                placeholder="Ej: iPhone 15 Pro"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Descripción</label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all resize-none"
                rows="3"
                placeholder="Describe las características del producto..."
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Precio Actual ($)</label>
              <input
                type="number"
                name="precio"
                value={formData.precio}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Precio Original ($)</label>
              <input
                type="number"
                name="precioOriginal"
                value={formData.precioOriginal}
                onChange={handleChange}
                min="0"
                step="0.01"
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
                placeholder="Opcional para ofertas"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Stock Disponible</label>
              <input
                type="number"
                name="stock"
                value={formData.stock}
                onChange={handleChange}
                required
                min="0"
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Rating</label>
              <select
                name="rating"
                value={formData.rating}
                onChange={handleChange}
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              >
                <option value="5.0">5.0 ⭐⭐⭐⭐⭐</option>
                <option value="4.5">4.5 ⭐⭐⭐⭐✰</option>
                <option value="4.0">4.0 ⭐⭐⭐⭐</option>
                <option value="3.5">3.5 ⭐⭐⭐✰</option>
                <option value="3.0">3.0 ⭐⭐⭐</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Reseñas</label>
              <input
                type="number"
                name="resenas"
                value={formData.resenas}
                onChange={handleChange}
                min="0"
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Categoria</label>
              <select
                name="categoria"
                value={formData.categoria}
                onChange={handleChange}
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all"
              >
                <option value="Smartphones">📱 Smartphones</option>
                <option value="Laptops">💻 Laptops</option>
                <option value="Tablets">📟 Tablets</option>
                <option value="Audio">🎧 Audio</option>
                <option value="Wearables">⌚ Wearables</option>
                <option value="Gaming">🎮 Gaming</option>
                <option value="Accesorios">🔌 Accesorios</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Icono</label>
              <div className="flex flex-wrap gap-2 mb-2">
                {emojis.map(emoji => (
                  <button
                    key={emoji}
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, imagen: emoji }))}
                    className={`text-2xl p-2 rounded-lg transition-all ${
                      formData.imagen === emoji 
                      ? 'bg-blue-100 border-2 border-blue-500 transform scale-110' 
                      : 'bg-gray-100 border-2 border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
              <input
                type="text"
                name="imagen"
                value={formData.imagen}
                onChange={handleChange}
                required
                className="w-full bg-gray-50 border-2 border-gray-300 rounded-xl px-4 py-3 text-gray-900 focus:border-blue-500 focus:ring-4 focus:ring-blue-100 transition-all text-2xl text-center"
              />
            </div>
          </div>

          <div className="flex items-center space-x-6 p-4 bg-gray-50 rounded-xl">
            <div className="flex items-center space-x-3">
              <input
                type="checkbox"
                name="oferta"
                checked={formData.oferta}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600 bg-white border-gray-300 rounded focus:ring-blue-500"
              />
              <div>
                <label className="text-sm font-semibold text-gray-700">En Oferta</label>
                <p className="text-xs text-gray-500">Mostrar como producto en promocion</p>
              </div>
            </div>
          </div>

          <div className="flex space-x-4 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onCancelar}
              className="flex-1 bg-gray-500 hover:bg-gray-600 text-white py-4 rounded-xl font-semibold transition-all duration-300"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white py-4 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg"
            >
              {producto ? '💾 Actualizar Producto' : '🚀 Crear Producto'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}