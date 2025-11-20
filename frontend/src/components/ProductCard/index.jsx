import { useState } from "react";
import { useProductStore } from "../../store/useProductStore";
import { Heart, Star, Package, TrendingUp } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { wishlistIds, toggleWishlist } = useProductStore();
  const [imageLoaded, setImageLoaded] = useState(false);
  
  const isAuthenticated = true;
  const isWishlisted = wishlistIds.includes(product._id);
  
  const getStockColor = (status) => {
    switch(status.toLowerCase()) {
      case 'in stock': return 'bg-green-100 text-green-700 border-green-200';
      case 'low stock': return 'bg-amber-100 text-amber-700 border-amber-200';
      case 'out of stock': return 'bg-red-100 text-red-700 border-red-200';
      default: return 'bg-gray-100 text-gray-700 border-gray-200';
    }
  };

  return (
    <div className="group relative bg-white rounded-2xl shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100">
      <div className="relative overflow-hidden bg-gray-100 h-64">
        <img 
          src={product.image} 
          alt={product.name}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-110 ${
            imageLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
        
        {isAuthenticated && (
          <button
            onClick={() => toggleWishlist(product._id)}
            className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md transition-all duration-300 shadow-lg hover:scale-110 active:scale-95 ${
              isWishlisted 
                ? 'bg-red-500 text-white shadow-red-200' 
                : 'bg-white/90 text-gray-700 hover:bg-white'
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart 
              size={20} 
              fill={isWishlisted ? 'currentColor' : 'none'}
              className="transition-all duration-300"
            />
          </button>
        )}
        
        <div className="absolute top-4 left-4">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border backdrop-blur-md ${getStockColor(product.stockStatus)}`}>
            <Package size={12} />
            {product.stockStatus}
          </span>
        </div>
        
        {product.rating > 4.7 && (
          <div className="absolute bottom-4 left-4">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold bg-purple-500 text-white backdrop-blur-md shadow-lg">
              <TrendingUp size={12} />
              Trending
            </span>
          </div>
        )}
      </div>

      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-medium text-indigo-600 bg-indigo-50 px-2.5 py-1 rounded-full">
            {product.category}
          </span>
          <span className="text-xs text-gray-500">•</span>
          <span className="text-xs font-medium text-gray-600">
            {product.brand}
          </span>
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-indigo-600 transition-colors duration-300">
          {product.name}
        </h3>

        <p className="text-sm text-gray-600 mb-4 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex flex-col">
            <span className="text-2xl font-bold text-gray-900">
              &#8377;{product.price.toFixed(2)}
            </span>
          </div>
          
          <div className="flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-full">
            <Star size={16} fill="#F59E0B" stroke="#F59E0B" />
            <span className="text-sm font-semibold text-amber-700">
              {product.rating}
            </span>
          </div>
        </div>

        <button className="w-full mt-4 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-md hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0">
          Add to Cart
        </button>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-indigo-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </div>
  );
};