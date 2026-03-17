import './globals.css';
import { AuthProvider } from '../contextos/AuthContext';
import SeccionUsuario from '../componentes/SeccionUsuario';

export const metadata = {
  title: 'NovaTech',
  description: 'La mejor tienda online de productos tecnologicos',
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body className="flex flex-col min-h-screen">
        <AuthProvider>
          <Header />  
          <div className="h-16"></div>
          <main className="flex-grow">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-lg border-b z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <a 
              href="/" 
              className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition-colors"
            >
              🛍️ NovaTech
            </a>
          </div>
          <nav className="flex items-center space-x-8">
            <a 
              href="/" 
              className="text-gray-700 hover:text-blue-600 font-medium transition-colors"
            >
              Inicio
            </a>
          </nav>
          <SeccionUsuario />
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">🛍️ NovaTech</h3>
            <p className="text-gray-300 mb-4">
              Tu tienda de confianza para productos tecnologicos. 
              Calidad garantizada y los mejores precios del mercado.
            </p>

          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rapidos</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Inicio</a></li>
              <li><a href="/productos" className="text-gray-300 hover:text-white transition-colors">Productos</a></li>
              <li><a href="/productos?categoria" className="text-gray-300 hover:text-white transition-colors">Categorías</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Soporte</h4>
            <ul className="space-y-2">
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Contacto</a></li>
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Ayuda</a></li>
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Envios</a></li>
              <li><a href="/" className="text-gray-300 hover:text-white transition-colors">Devoluciones</a></li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-300">
          <p>&copy; 2025 NovaTech. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}