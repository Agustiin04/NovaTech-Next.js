export default function Boton({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}) {
  const baseStyles = 'px-6 py-3 rounded-xl font-semibold transition-all duration-300 transform hover:scale-105';
  
  const variants = {
    primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-2xl',
    secondary: 'bg-white text-gray-800 border-2 border-gray-200 hover:border-blue-500 hover:shadow-xl',
    danger: 'bg-gradient-to-r from-red-500 to-pink-600 text-white hover:shadow-2xl',
    success: 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:shadow-2xl',
    ghost: 'bg-transparent text-gray-600 hover:text-blue-600 hover:bg-blue-50'
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}