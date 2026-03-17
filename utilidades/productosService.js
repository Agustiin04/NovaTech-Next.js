export const ProductosService = {
  obtenerTodos() {
    if (typeof window === 'undefined') {
      return this.obtenerProductosPredeterminados();
    }

    try {
      const productosGuardados = localStorage.getItem('productos');
      if (productosGuardados) {
        const productos = JSON.parse(productosGuardados);
        if (productos.length > 0) {
          return productos;
        }
      }
    } catch (error) {
      console.error('Error al cargar productos desde localStorage:', error);
    }
    
    const productosPredeterminados = this.obtenerProductosPredeterminados();
    this.guardarProductos(productosPredeterminados);
    return productosPredeterminados;
  },

  obtenerProductosPredeterminados() {
    return [
      {
        id: 1,
        nombre: "MacBook Air M3",
        descripcion: "Laptop ultradelgada con chip M3 y pantalla Liquid Retina",
        precio: 1299,
        precioOriginal: 1499,
        rating: "4.7",
        resenas: 24,
        categoria: "Laptops",
        stock: 15,
        oferta: true,
        imagen: "/images/mba_15_m3_2024_hero.png"
      },
      {
        id: 2,
        nombre: "iPhone 15 Pro",
        descripcion: "Teléfono profesional con titanio y cámara avanzada",
        precio: 999,
        precioOriginal: null,
        rating: "4.8",
        resenas: 156,
        categoria: "Smartphones",
        stock: 8,
        oferta: false,
        imagen: "/images/iphone_15_pro.png"
      },
      {
        id: 3,
        nombre: "iPad Pro",
        descripcion: "Tablet profesional con pantalla Liquid Retina XDR",
        precio: 1099,
        precioOriginal: 1299,
        rating: "4.6",
        resenas: 89,
        categoria: "Tablets",
        stock: 12,
        oferta: true,
        imagen: "/images/apple-ipad-pro.png"
      },
      {
        id: 4,
        nombre: "Apple Watch Series 9",
        descripcion: "Reloj inteligente con pantalla Always-On",
        precio: 399,
        precioOriginal: null,
        rating: "4.5",
        resenas: 203,
        categoria: "Wearables",
        stock: 25,
        oferta: false,
        imagen: "/images/apple-watch-series-9.png"
      },
      {
        id: 5,
        nombre: "AirPods Pro 2da Gen",
        descripcion: "Audífonos con cancelación activa de ruido",
        precio: 249,
        precioOriginal: 299,
        rating: "4.4",
        resenas: 312,
        categoria: "Audio",
        stock: 30,
        oferta: true,
        imagen: "/images/airpods-Pro-2nd-gen.png"
      },
      {
        id: 6,
        nombre: "MacBook Pro 16\"",
        descripcion: "Laptop profesional con chip M3 Pro y pantalla XDR",
        precio: 2499,
        precioOriginal: null,
        rating: "4.9",
        resenas: 47,
        categoria: "Laptops",
        stock: 5,
        oferta: false,
        imagen: "/images/MacBook-pro-16.png"
      },
      {
        id: 7,
        nombre: "Samsung Galaxy S24 Ultra",
        descripcion: "Smartphone con IA integrada y cámara profesional",
        precio: 1199,
        precioOriginal: 1299,
        rating: "4.6",
        resenas: 189,
        categoria: "Smartphones",
        stock: 18,
        oferta: true,
        imagen: "/images/Samsung-GalaxyS24-Ultra-png.png"
      },
      {
        id: 8,
        nombre: "PlayStation 5",
        descripcion: "Consola de última generación para gaming",
        precio: 499,
        precioOriginal: null,
        rating: "4.8",
        resenas: 445,
        categoria: "Gaming",
        stock: 3,
        oferta: false,
        imagen: "/images/PlayStation5.png"
      },
      {
        id: 9,
        nombre: "Nintendo Switch OLED",
        descripcion: "Consola híbrida con pantalla OLED mejorada",
        precio: 349,
        precioOriginal: 399,
        rating: "4.6",
        resenas: 312,
        categoria: "Gaming",
        stock: 20,
        oferta: true,
        imagen: "/images/Nintendo-Switch-OLED.png"
      },
      {
        id: 10,
        nombre: "Samsung Galaxy Tab S9",
        descripcion: "Tablet Android premium con S Pen incluido",
        precio: 799,
        precioOriginal: null,
        rating: "4.4",
        resenas: 78,
        categoria: "Tablets",
        stock: 15,
        oferta: false,
        imagen: "/images/Samsung-Galaxy-Tab-s9.png"
      }
    ];
  },

  obtenerPorId(id) {
    const productos = this.obtenerTodos();
    const productoId = parseInt(id);
    return productos.find(p => p.id === productoId);
  },

  obtenerOfertas() {
    const productos = this.obtenerTodos();
    return productos.filter(p => p.oferta);
  },

  obtenerPorCategoria(categoria) {
    const productos = this.obtenerTodos();
    return productos.filter(p => p.categoria === categoria);
  },

  obtenerDestacados() {
    const productos = this.obtenerTodos();
    return productos.filter(p => p.rating >= 4.5);
  },

  agregarProducto(nuevoProducto) {
    const productos = this.obtenerTodos();
    const id = productos.length > 0 ? Math.max(...productos.map(p => p.id)) + 1 : 1;
    
    const productoCompleto = {
      ...nuevoProducto,
      id: id,
      descripcion: nuevoProducto.descripcion || `Descripción de ${nuevoProducto.nombre}`,
      rating: nuevoProducto.rating || "4.0",
      resenas: nuevoProducto.resenas || 0,
      precioOriginal: nuevoProducto.precioOriginal || null,
      imagen: nuevoProducto.imagen || "📱"
    };

    const nuevosProductos = [...productos, productoCompleto];
    this.guardarProductos(nuevosProductos);
    return productoCompleto;
  },

  actualizarProducto(id, datosActualizados) {
    const productos = this.obtenerTodos();
    const productosActualizados = productos.map(p => 
      p.id === id ? { ...p, ...datosActualizados } : p
    );
    this.guardarProductos(productosActualizados);
    return datosActualizados;
  },

  eliminarProducto(id) {
    const productos = this.obtenerTodos();
    const productosFiltrados = productos.filter(p => p.id !== id);
    this.guardarProductos(productosFiltrados);
    return true;
  },

  guardarProductos(productos) {
    if (typeof window !== 'undefined') {
      try {
        localStorage.setItem('productos', JSON.stringify(productos));
      } catch (error) {
        console.error('Error al guardar productos en localStorage:', error);
      }
    }
  },

  resetearProductos() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('productos');
    }
    return this.obtenerProductosPredeterminados();
  }
};