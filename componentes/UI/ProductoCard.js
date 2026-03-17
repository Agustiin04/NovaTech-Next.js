'use client';

import { useState } from 'react';
import Link from 'next/link';
import Boton from './Boton';

export default function ProductoCard({ producto }) {
  const [esFavorito, setEsFavorito] = useState(false);

  const toggleFavorito = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setEsFavorito(!esFavorito);
  };

  return (
    <div className="group bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 h-full flex flex-col">

      <div className="relative overflow-hidden bg-gray-50">
        <div className="w-full h-48 flex items-center justify-center p-4">
          <img 
            src={producto.imagen} 
            alt={producto.nombre}
            className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        

        <button 
          onClick={toggleFavorito}
          className="absolute top-3 right-3 bg-white rounded-full p-2 shadow-md hover:shadow-lg transition-shadow z-10"
        >
          {esFavorito ? '❤️' : '🤍'}
        </button>

        {producto.oferta && (
          <div className="absolute top-3 left-3 bg-red-500 text-white px-2 py-1 rounded-full text-xs font-bold">
            OFERTA
          </div>
        )}
      </div>

      <div className="p-5 flex flex-col flex-grow">
        <h3 className="font-semibold text-gray-900 text-lg mb-2 line-clamp-2">
          {producto.nombre}
        </h3>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2 leading-relaxed flex-grow">
          {producto.descripcion}
        </p>

        <div className="flex items-center gap-2 mb-3">
          <span className="text-xl font-bold text-gray-900">
            ${producto.precio}
          </span>
          {producto.precioOriginal && (
            <span className="text-sm text-gray-500 line-through">
              ${producto.precioOriginal}
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 mb-4">
          <div className="flex items-center gap-1">
            <span className="text-yellow-400 text-sm">⭐</span>
            <span className="text-sm font-medium text-gray-700">
              {producto.rating}
            </span>
          </div>
          <span className="text-gray-500 text-sm">-</span>
          <span className="text-gray-500 text-sm">{producto.resenas} reseñas</span>
        </div>

        <Link href={`/productos/${producto.id}`} className="block">
          <Boton 
            variant="primary" 
            className="w-full text-sm py-2.5 font-medium"
            disabled={producto.stock === 0}
          >
            {producto.stock === 0 ? 'Agotado' : 'Ver Detalles'}
          </Boton>
        </Link>
      </div>
    </div>
  );
}