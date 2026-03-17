import { useState, useEffect } from 'react';
import { ProductosService } from '../utilidades/productosService';

export function useProductos() {
  const [productos, setProductos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    cargarProductos();
  }, []);

  const cargarProductos = () => {
    try {
      setCargando(true);
      setError(null);
      const productosCargados = ProductosService.obtenerTodos();
      setProductos(productosCargados);
    } catch (err) {
      setError(err.message);
      console.error('Error cargando productos:', err);
    } finally {
      setCargando(false);
    }
  };

  const agregarProducto = (nuevoProducto) => {
    try {
      setError(null);
      const productoAgregado = ProductosService.agregarProducto(nuevoProducto);
      const productosActualizados = ProductosService.obtenerTodos();
      setProductos(productosActualizados);
      return productoAgregado;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const editarProducto = (id, datosActualizados) => {
    try {
      setError(null);
      ProductosService.actualizarProducto(id, datosActualizados);
      const productosActualizados = ProductosService.obtenerTodos();
      setProductos(productosActualizados);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const eliminarProducto = (id) => {
    try {
      setError(null);
      ProductosService.eliminarProducto(id);
      const productosActualizados = ProductosService.obtenerTodos();
      setProductos(productosActualizados);
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const obtenerPorId = (id) => {
    return ProductosService.obtenerPorId(id);
  };

  const obtenerPorCategoria = (categoria) => {
    return ProductosService.obtenerPorCategoria(categoria);
  };

  const obtenerOfertas = () => {
    return ProductosService.obtenerOfertas();
  };

  const obtenerDestacados = () => {
    return ProductosService.obtenerDestacados();
  };

  const resetearProductos = () => {
    ProductosService.resetearProductos();
    cargarProductos();
  };

  return {
    productos,
    cargando,
    error,
    
    agregarProducto,
    editarProducto,
    eliminarProducto,
    resetearProductos,
    
    obtenerPorId,
    obtenerPorCategoria,
    obtenerOfertas,
    obtenerDestacados,
    
    cargarProductos
  };
}