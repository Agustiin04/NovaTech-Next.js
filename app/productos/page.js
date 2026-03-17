'use client';

import { useSearchParams } from 'next/navigation';
import ProductoCard from '../../componentes/UI/ProductoCard';
import Boton from '../../componentes/UI/Boton';
import { ProductosService } from '../../utilidades/productosService';
import { useState, useEffect, useMemo } from 'react';

export default function Productos() {
  const searchParams = useSearchParams();
  const categoria = searchParams.get('categoria');
  const filtro = searchParams.get('filtro');
  
  const [productosFiltrados, setProductosFiltrados] = useState([]);
  const [categoriaActual, setCategoriaActual] = useState(categoria || 'Todos');
  const [busqueda, setBusqueda] = useState('');
  

  const productos = useMemo(() => ProductosService.obtenerTodos(), []);
  const categorias = useMemo(() => [...new Set(productos.map(p => p.categoria))], [productos]);

  useEffect(() => {
    let productosFiltrados = productos;


    if (categoria && categoria !== 'Todos') {
      productosFiltrados = productosFiltrados.filter(p => p.categoria === categoria);
      setCategoriaActual(categoria);
    } else if (filtro === 'ofertas') {
      setCategoriaActual('Ofertas');
    } else {
      setCategoriaActual('Todos');
    }

    if (filtro === 'ofertas') {
      productosFiltrados = productosFiltrados.filter(p => p.oferta);
    }


    if (busqueda) {
      productosFiltrados = productosFiltrados.filter(producto =>
        producto.nombre.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.categoria.toLowerCase().includes(busqueda.toLowerCase()) ||
        producto.descripcion.toLowerCase().includes(busqueda.toLowerCase())
      );
    }

    setProductosFiltrados(productosFiltrados);
  }, [categoria, filtro, productos, busqueda]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 py-8">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">
            {categoriaActual === 'Todos' ? 'Catálogo de ' : `${categoriaActual} - `}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {categoriaActual === 'Todos' ? 'Productos' : 'Productos'}
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {categoriaActual === 'Todos' 
              ? 'Explora nuestra exclusiva selección de tecnología de vanguardia' 
              : `Descubre los mejores productos ${categoriaActual.toLowerCase()}`
            }
          </p>
        </div>


        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl p-4 text-center shadow-lg">
            <div className="text-2xl font-bold text-blue-600">{productosFiltrados.length}</div>
            <div className="text-sm text-gray-600">Productos</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-lg">
            <div className="text-2xl font-bold text-green-600">{categorias.length}</div>
            <div className="text-sm text-gray-600">Categorías</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-lg">
            <div className="text-2xl font-bold text-red-600">
              {productosFiltrados.filter(p => p.oferta).length}
            </div>
            <div className="text-sm text-gray-600">En Oferta</div>
          </div>
          <div className="bg-white rounded-xl p-4 text-center shadow-lg">
            <div className="text-2xl font-bold text-purple-600">
              {productosFiltrados.reduce((total, p) => total + p.stock, 0)}
            </div>
            <div className="text-sm text-gray-600">En Stock</div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            <div className="flex flex-wrap gap-2">
              <a href="/productos">
                <Boton 
                  variant={categoriaActual === 'Todos' ? 'primary' : 'ghost'} 
                  className="text-sm"
                >
                  Todos
                </Boton>
              </a>
              {categorias.map(cat => (
                <a key={cat} href={`/productos?categoria=${cat}`}>
                  <Boton 
                    variant={categoriaActual === cat ? 'primary' : 'ghost'} 
                    className="text-sm"
                  >
                    {cat}
                  </Boton>
                </a>
              ))}
              <a href="/productos?filtro=ofertas">
                <Boton 
                  variant={categoriaActual === 'Ofertas' ? 'primary' : 'ghost'} 
                  className="text-sm"
                >
                  🔥 Ofertas
                </Boton>
              </a>
            </div>
            
            <div className="flex gap-4">
              <select className="bg-gray-50 border border-gray-200 rounded-xl px-4 py-2 text-gray-700 focus:outline-none focus:border-blue-500">
                <option>Ordenar por: Destacados</option>
                <option>Precio: Menor a Mayor</option>
                <option>Precio: Mayor a Menor</option>
                <option>Mejor Valorados</option>
              </select>
              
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

          {busqueda && (
            <div className="mt-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
              <p className="text-blue-700 text-sm">
                {productosFiltrados.length === 0 
                  ? `No se encontraron productos para "${busqueda}"`
                  : `Mostrando ${productosFiltrados.length} producto${productosFiltrados.length !== 1 ? 's' : ''} para "${busqueda}"`
                }
              </p>
            </div>
          )}
        </div>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {productosFiltrados.map((producto) => (
            <ProductoCard key={producto.id} producto={producto} />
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
                : categoriaActual !== 'Todos' 
                  ? `No encontramos productos en la categoría "${categoriaActual}"`
                  : 'Próximamente agregaremos más productos a nuestro catálogo.'
              }
            </p>
            {busqueda && (
              <button 
                onClick={() => setBusqueda('')}
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 mr-4"
              >
                Limpiar Busqueda
              </button>
            )}
            <a href="/productos">
              <Boton variant="primary">Ver Todos los Productos</Boton>
            </a>
          </div>
        )}
      </div>
    </div>
  );
}