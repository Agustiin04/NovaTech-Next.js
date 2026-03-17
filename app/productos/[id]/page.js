'use client';

import { useParams, useRouter } from 'next/navigation';
import { ProductosService } from '../../../utilidades/productosService';
import Boton from '../../../componentes/UI/Boton';
import { useState, useMemo } from 'react';

export default function DetalleProducto() {
  const params = useParams();
  const router = useRouter();
  const { id } = params;
  
  const [cantidad, setCantidad] = useState(1);
  const [esFavorito, setEsFavorito] = useState(false);
  const [imagenActiva, setImagenActiva] = useState(0);

  const producto = useMemo(() => ProductosService.obtenerPorId(parseInt(id)), [id]);
  const productosRelacionados = useMemo(() => {
    if (!producto) return [];
    const todosProductos = ProductosService.obtenerTodos();
    return todosProductos
      .filter(p => p.categoria === producto.categoria && p.id !== producto.id)
      .slice(0, 4);
  }, [producto]);


  const reseñas = useMemo(() => {
    if (!producto) return [];
    return [
      {
        usuario: "Ana García",
        fecha: "2024-01-15",
        rating: parseFloat(producto.rating),
        comentario: "Excelente producto, superó mis expectativas. La calidad es increíble y el envío fue muy rápido.",
        likes: 24,
        verificada: true
      },
      {
        usuario: "Carlos López",
        fecha: "2024-01-10", 
        rating: Math.max(parseFloat(producto.rating) - 0.3, 1),
        comentario: "Muy buen producto, lo recomiendo. Funciona perfectamente para lo que necesito.",
        likes: 18,
        verificada: true
      },
      {
        usuario: "María Rodríguez",
        fecha: "2024-01-05",
        rating: Math.min(parseFloat(producto.rating) + 0.2, 5),
        comentario: "Increíble calidad-precio. Estoy muy satisfecho con mi compra, totalmente recomendado.",
        likes: 31,
        verificada: false
      }
    ];
  }, [producto]);

  if (!producto) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">😕</div>
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Producto no encontrado</h1>
          <p className="text-gray-600 mb-4">El producto que buscas no existe en nuestro catalogo.</p>
          <Boton 
            variant="primary" 
            onClick={() => router.push('/productos')}
          >
            Volver al catalogo
          </Boton>
        </div>
      </div>
    );
  }

  const handleAgregarCarrito = () => {
  
    alert(`Agregaste ${cantidad} ${producto.nombre} al carrito`);
  };

  const toggleFavorito = () => {
    setEsFavorito(!esFavorito);
  };

  const incrementarCantidad = () => {
    if (cantidad < producto.stock) {
      setCantidad(cantidad + 1);
    }
  };

  const decrementarCantidad = () => {
    if (cantidad > 1) {
      setCantidad(cantidad - 1);
    }
  };

  const imagenesAdicionales = [
    producto.imagen,
    producto.imagen,
    producto.imagen
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
      
        <div className="mb-6">
          <button 
            onClick={() => router.back()}
            className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
          >
            <span>←</span> Volver atrás
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-8">
            
            <div className="space-y-4">
              
              <div className="rounded-xl overflow-hidden border border-gray-200 bg-gray-50 flex items-center justify-center h-96">
                <img 
                  src={imagenesAdicionales[imagenActiva]} 
                  alt={producto.nombre}
                  className="w-full h-full object-contain max-h-96"
                />
              </div>
              
              
              <div className="flex gap-2 justify-center">
                {imagenesAdicionales.map((imagen, index) => (
                  <button
                    key={index}
                    onClick={() => setImagenActiva(index)}
                    className={`w-16 h-16 border rounded-lg overflow-hidden cursor-pointer flex items-center justify-center ${
                      imagenActiva === index ? 'border-blue-500 border-2' : 'border-gray-300'
                    }`}
                  >
                    <img 
                      src={imagen} 
                      alt={`Vista ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            
            <div className="space-y-6">
              
              <div>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full">
                    {producto.categoria}
                  </span>
                  {producto.oferta && (
                    <span className="inline-block bg-red-100 text-red-800 text-sm font-semibold px-3 py-1 rounded-full">
                      🔥 OFERTA ESPECIAL
                    </span>
                  )}
                  {producto.stock < 5 && producto.stock > 0 && (
                    <span className="inline-block bg-orange-100 text-orange-800 text-sm font-semibold px-3 py-1 rounded-full">
                      ⚡ Últimas unidades
                    </span>
                  )}
                </div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-3">
                  {producto.nombre}
                </h1>
                
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <span 
                          key={i} 
                          className={`text-xl ${
                            i < Math.floor(parseFloat(producto.rating)) 
                              ? 'text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                    <span className="font-semibold text-gray-700">{producto.rating}</span>
                    <span className="text-gray-500">({producto.resenas} reseñas)</span>
                  </div>
                  
                  <div className={`text-sm font-semibold ${producto.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {producto.stock > 0 ? `✅ ${producto.stock} en stock` : '❌ Agotado'}
                  </div>
                </div>
              </div>

              <div className="space-y-2 border-b border-gray-200 pb-4">
                <div className="flex items-center gap-3">
                  <span className="text-4xl font-bold text-gray-900">
                    ${producto.precio}
                  </span>
                  {producto.precioOriginal && (
                    <span className="text-xl text-gray-500 line-through">
                      ${producto.precioOriginal}
                    </span>
                  )}
                </div>
                {producto.oferta && producto.precioOriginal && (
                  <p className="text-green-600 font-semibold text-lg">
                    🎉 ¡Ahorras ${producto.precioOriginal - producto.precio}!
                  </p>
                )}
              </div>

              <div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Descripcion</h3>
                <p className="text-gray-600 leading-relaxed text-lg">
                  {producto.descripcion}
                </p>
              </div>

              <div className="flex items-center gap-4">
                <span className="text-lg font-semibold text-gray-800">Cantidad:</span>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={decrementarCantidad}
                    disabled={cantidad <= 1}
                    className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center disabled:opacity-50"
                  >
                    -
                  </button>
                  <span className="w-12 text-center text-lg font-semibold">{cantidad}</span>
                  <button 
                    onClick={incrementarCantidad}
                    disabled={cantidad >= producto.stock}
                    className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center disabled:opacity-50"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <Boton 
                  variant="primary" 
                  className="flex-1 text-lg py-4 font-semibold"
                  disabled={producto.stock === 0}
                  onClick={handleAgregarCarrito}
                >
                  {producto.stock === 0 ? 'Agotado' : `🛒 Agregar al Carrito - $${producto.precio * cantidad}`}
                </Boton>
                
                <Boton 
                  variant="ghost" 
                  className="text-lg p-4 border-2"
                  onClick={toggleFavorito}
                >
                  {esFavorito ? '❤️' : '🤍'}
                </Boton>
              </div>

              <div className="border-t border-gray-200 pt-4">
                <div className="grid grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <span>🚚</span>
                    <span>Envio gratis desde $500</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🔄</span>
                    <span>30 dias para devolver</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>🛡️</span>
                    <span>Garantia de 1 año</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span>💳</span>
                    <span>Pago seguro</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>


        {productosRelacionados.length > 0 && (
          <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
            <div className="p-8">
              <h2 className="text-3xl font-bold text-gray-800 mb-6">Productos Relacionados</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {productosRelacionados.map((productoRel) => (
                  <div key={productoRel.id} className="border border-gray-200 rounded-lg p-4">
                    <img 
                      src={productoRel.imagen} 
                      alt={productoRel.nombre}
                      className="w-full h-32 object-contain mb-3"
                    />
                    <h3 className="font-semibold text-gray-800 mb-2">{productoRel.nombre}</h3>
                    <p className="text-lg font-bold text-gray-900">${productoRel.precio}</p>
                    <button 
                      onClick={() => router.push(`/productos/${productoRel.id}`)}
                      className="w-full mt-3 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600"
                    >
                      Ver Detalles
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">📝 Reseñas y Calificaciones</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div>
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl font-bold text-gray-800">{producto.rating}</div>
                  <div>
                    <div className="flex items-center gap-1 mb-1">
                      {[...Array(5)].map((_, i) => (
                        <span 
                          key={i} 
                          className={`text-xl ${
                            i < Math.floor(parseFloat(producto.rating)) 
                              ? 'text-yellow-400' 
                              : 'text-gray-300'
                          }`}
                        >
                          ⭐
                        </span>
                      ))}
                    </div>
                    <p className="text-gray-600">Basado en {producto.resenas} reseñas</p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2">
                {[5, 4, 3, 2, 1].map((stars) => (
                  <div key={stars} className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 w-8">{stars}⭐</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ 
                          width: `${stars === 5 ? '70%' : stars === 4 ? '20%' : stars === 3 ? '7%' : stars === 2 ? '2%' : '1%'}` 
                        }}
                      ></div>
                    </div>
                    <span className="text-sm text-gray-600 w-12">
                      {stars === 5 ? '70%' : stars === 4 ? '20%' : stars === 3 ? '7%' : stars === 2 ? '2%' : '1%'}
                    </span>
                  </div>
                ))}
              </div>
            </div>


            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4">Reseñas recientes</h3>
              
              {reseñas.map((reseña, index) => (
                <div key={index} className="border border-gray-200 rounded-lg p-6">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-gray-800">{reseña.usuario}</h4>
                        {reseña.verificada && (
                          <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">✓ Verificada</span>
                        )}
                      </div>
                      <p className="text-gray-500 text-sm">{reseña.fecha}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <span className="text-yellow-400">⭐</span>
                      <span className="font-semibold">{reseña.rating.toFixed(1)}</span>
                    </div>
                  </div>
                  <p className="text-gray-600 mb-3">{reseña.comentario}</p>
                  <div className="flex justify-between items-center">
                    <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                      👍 Útil ({reseña.likes})
                    </button>
                    <button className="text-gray-500 hover:text-gray-700 text-sm">
                      Reportar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center mt-8">
              <Boton variant="ghost" className="border-2 border-gray-300">
                Ver todas las {producto.resenas} reseñas
              </Boton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}