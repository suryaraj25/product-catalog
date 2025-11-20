import React from 'react';
import { Link, useNavigate } from 'react-router';
import { Heart, LogOut } from 'lucide-react';
import { useProductStore } from '../../store';

export const Header = () => {
  const navigate = useNavigate();
  const { wishlistIds, logoutUser } = useProductStore();
  const wishlistCount = wishlistIds.length;
  const isAuthenticated = !!localStorage.getItem('userToken');

  const handleLogout = () => {
    logoutUser();
    localStorage.removeItem('userToken');   
    navigate('/login'); 
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-16">
         
        <Link to="/" className="flex items-center space-x-2">
          <div className="bg-indigo-600 w-8 h-8 rounded-lg"></div> 
          <span className="text-2xl font-bold text-gray-900">ShopEase</span>
        </Link>

        <div className="flex items-center space-x-6">
          
          {isAuthenticated && (
            <div className="relative">
                <Link 
                to="/wishlist" 
                className="flex items-center space-x-1 text-gray-600 hover:text-indigo-600 transition-colors"
                >
                <Heart 
                    size={24} 
                    className={wishlistCount > 0 ? "fill-indigo-500 text-indigo-500" : ""} 
                />
                {wishlistCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full text-xs w-5 h-5 flex items-center justify-center">
                    {wishlistCount}
                    </span>
                )}
                </Link>
            </div>
          )}
          
          {isAuthenticated && (
            <button 
              onClick={handleLogout}
              className="flex items-center space-x-1 text-gray-600 hover:text-red-500 transition-colors cursor-pointer"
            >
              <LogOut size={24}/>
            </button>
          )}

          {!isAuthenticated && (
            <div className="flex items-center space-x-4">
               <Link 
                    to="/login" 
                    className="px-4 py-2 text-sm font-medium text-indigo-600 hover:text-indigo-800"
                >
                    Login
                </Link>
                <Link 
                    to="/register" 
                    className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                    Register
                </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};