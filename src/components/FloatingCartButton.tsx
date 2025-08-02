import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const FloatingCartButton: React.FC = () => {
  const { getCartCount } = useCart();

  return (
    <Link
      to="/order"
      className="fixed bottom-6 right-6 bg-blue-600 dark:bg-blue-700 text-white p-4 rounded-full shadow-lg dark:shadow-gray-900 hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 hover-scale animate-float z-50"
      style={{animationDelay: '1s'}}
    >
      <ShoppingCart className="w-6 h-6 animate-pulse-custom" />
      {getCartCount() > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-6 h-6 flex items-center justify-center animate-bounce-custom">
          {getCartCount()}
        </span>
      )}
    </Link>
  );
};

export default FloatingCartButton; 