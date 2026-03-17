'use client';
import { createContext, useContext, useState, useEffect } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const AuthContext = createContext(undefined);

export function AuthProvider({ children }) {
  const [usuario, setUsuario, { cargando: cargandoStorage }] = useLocalStorage('usuario', null);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    if (!cargandoStorage) {
      setCargando(false);
    }
  }, [cargandoStorage]);

  const iniciarSesion = (email, password) => {
    const usuarios = [
      {
        id: 1,
        email: "admin@tienda.com",
        password: "admin123",
        nombre: "Administrador",
        rol: "admin"
      },
      {
        id: 2,
        email: "usuario@tienda.com", 
        password: "user123",
        nombre: "Juan Pérez",
        rol: "usuario"
      }
    ];

    const usuarioEncontrado = usuarios.find(
      u => u.email === email && u.password === password
    );

    if (usuarioEncontrado) {
      setUsuario(usuarioEncontrado);
      return { exito: true, mensaje: "Inicio de sesión exitoso" };
    } else {
      return { exito: false, mensaje: "Credenciales incorrectas" };
    }
  };

  const registrar = (datosUsuario) => {
    const nuevoUsuario = {
      id: Date.now(),
      ...datosUsuario,
      rol: "usuario"
    };

    setUsuario(nuevoUsuario);
    return { exito: true, mensaje: "Registro exitoso" };
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  const esAdmin = () => {
    return usuario && usuario.rol === "admin";
  };

  const estaAutenticado = !!usuario;
  const esAdministrador = esAdmin();

  const valor = {
    usuario,
    cargando,
    
    iniciarSesion,
    registrar,
    cerrarSesion,
    esAdmin,
    
    estaAutenticado,
    esAdministrador
  };

  return (
    <AuthContext.Provider value={valor}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}