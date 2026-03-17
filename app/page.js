import Link from 'next/link';
import ProductoCard from '../componentes/UI/ProductoCard';
import Boton from '../componentes/UI/Boton';
import { ProductosService } from '../utilidades/productosService';

export default function Home() {
  const productosDestacados = ProductosService.obtenerTodos().slice(0, 8);
  const productosOferta = ProductosService.obtenerOfertas().slice(0, 4);
  const categorias = [
    { nombre: '📱 Smartphones', color: 'from-blue-500 to-cyan-500', icon: '📱', categoria: 'Smartphones' },
    { nombre: '💻 Laptops', color: 'from-purple-500 to-pink-500', icon: '💻', categoria: 'Laptops' },
    { nombre: '📟 Tablets', color: 'from-green-500 to-emerald-500', icon: '📟', categoria: 'Tablets' },
    { nombre: '🎧 Audio', color: 'from-orange-500 to-red-500', icon: '🎧', categoria: 'Audio' },
    { nombre: '🎮 Gaming', color: 'from-indigo-500 to-blue-500', icon: '🎮', categoria: 'Gaming' },
    { nombre: '⌚ Wearables', color: 'from-teal-500 to-blue-500', icon: '⌚', categoria: 'Wearables' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      
      <section className="relative bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Tecnologia de 
            <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent"> Vanguardia</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            Descubre los mejores productos tecnologicos al mejor precio
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/productos">
              <Boton variant="primary" className="bg-white text-blue-600 hover:bg-gray-100 text-lg px-8 py-3">
                Explorar Productos
              </Boton>
            </Link>
            <Link href="/productos?filtro=ofertas">
              <Boton variant="ghost" className="border-white text-white hover:bg-white hover:bg-opacity-10 text-lg px-8 py-3">
                Ver Ofertas
              </Boton>
            </Link>
          </div>
        </div>
      </section>

      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            Explora por <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Categoria</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categorias.map((cat, index) => (
              <Link 
                key={index}
                href={`/productos?categoria=${cat.categoria}`}
                className={`bg-gradient-to-r ${cat.color} rounded-2xl p-8 text-white shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 cursor-pointer block`}
              >
                <div className="text-4xl mb-4">{cat.icon}</div>
                <h3 className="text-2xl font-bold mb-2">{cat.nombre}</h3>
                <p className="opacity-90">Descubre los mejores productos</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      
      {productosOferta.length > 0 && (
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex justify-between items-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800">
                <span className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-transparent">Ofertas Especiales</span>
              </h2>
              <Link href="/productos?filtro=ofertas">
                <Boton variant="primary" className="text-lg px-6 py-3">
                  Ver Todas las Ofertas
                </Boton>
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {productosOferta.map((producto) => (
                <ProductoCard key={producto.id} producto={producto} />
              ))}
            </div>
          </div>
        </section>
      )}

      
      <section className="py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center text-gray-800 mb-12">
            ⭐ <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">Productos Destacados</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {productosDestacados.map((producto) => (
              <ProductoCard key={producto.id} producto={producto} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/productos">
              <Boton variant="primary" className="text-lg px-8 py-3">
                Ver Todos los Productos
              </Boton>
            </Link>
          </div>
        </div>
      </section>

      
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl mb-4">🚚</div>
              <h3 className="text-xl font-bold mb-2">Envío Gratis</h3>
              <p className="text-gray-600">En compras mayores a $500</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-bold mb-2">Garantia</h3>
              <p className="text-gray-600">1 año de garantía en todos los productos</p>
            </div>
            <div className="text-center">
              <div className="text-4xl mb-4">💳</div>
              <h3 className="text-xl font-bold mb-2">Pago Seguro</h3>
              <p className="text-gray-600">Transacciones 100% seguras</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}