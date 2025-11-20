import { useEffect, useState } from "react";
import { useProductStore } from "../../store";
import { ChevronLeft, ChevronRight, Filter, Grid, List, Search, X } from "lucide-react";
import { ProductCard } from "../../components/ProductCard";

export const ProductListingPage = () => {
  const { products, loading, noResultsMessage, filters, totalPages, fetchProducts, setFilter, fetchWishlist } = useProductStore();
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  
  const [tempFilters, setTempFilters] = useState({...filters});

  const dummyCategories = ['Electronics', 'Wearables', 'Furniture','Home Appliances','Accessories','Gaming','Smart Home','Kitchen','Sports'];
  const dummyBrands = ['AudioPro', 'FitTech', 'ComfortPlus', 'GameTech', 'LightCo'];

  useEffect(()=>{
    fetchProducts();
  },[filters])

  useEffect(()=>{
    fetchWishlist();
  },[])


  const handleSearchSubmit = (e) => {
    e.preventDefault();
    applyFilters(); 
  };

  const activeFiltersCount = [
    tempFilters.category,
    tempFilters.brand,
    tempFilters.priceRange,
    tempFilters.rating > 0
  ].filter(Boolean).length;

  const clearAllFilters = () => {
    const defaultFilters ={
        keyword: '',
        category: '',
        brand: '',
        priceRange: '',
        rating: 0,
        pageNumber:1
    }
    setTempFilters(defaultFilters);
    setFilter('keyword', '');
    setFilter('category', '');
    setFilter('brand', '');
    setFilter('priceRange', '');
    setFilter('rating', 0);
    setShowFilters(false);
  };

 
  const applyFilters =()=>{
      Object.keys(tempFilters).forEach(key => {
        setFilter(key,tempFilters[key])
      });
      setFilter('pageNumber',1)
      setShowFilters(false);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      <div className="bg-white shadow-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">Product Catalog</h1>
              <p className="text-gray-600">Discover our curated collection of premium products</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'grid' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                <Grid size={20} />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-lg transition-colors ${viewMode === 'list' ? 'bg-indigo-100 text-indigo-600' : 'text-gray-400 hover:bg-gray-100'}`}
              >
                <List size={20} />
              </button>
            </div>
          </div>

          <form onSubmit={handleSearchSubmit} className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or description..."
              value={tempFilters.keyword} 
              onChange={(e) => setTempFilters({...tempFilters, keyword: e.target.value})}
              className="w-full pl-12 pr-32 py-4 rounded-xl border border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 outline-none transition-all text-gray-900 placeholder-gray-400"
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-2">
              <button
                type="button"
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors"
              >
                <Filter size={18} />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="bg-indigo-600 text-white text-xs font-bold px-2 py-0.5 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
              >
                Search
              </button>
            </div>
          </form>
        </div>
      </div>

      {showFilters && (
        <div className="bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-6 py-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Filter Products</h3>
              <div className="flex gap-2">
                {activeFiltersCount > 0 && (
                  <button
                    onClick={clearAllFilters}
                    className="flex items-center gap-1 text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                  >
                    <X size={16} />
                    Clear All
                  </button>
                )}
                <button
                  onClick={() => setShowFilters(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Category</label>
                <select
                  value={tempFilters.category} 
                  onChange={(e) => setTempFilters({...tempFilters, category: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                >
                  <option value="">All Categories</option>
                  {dummyCategories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Brand</label>
                <select
                  value={tempFilters.brand} 
                  onChange={(e) => setTempFilters({...tempFilters, brand: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                >
                  <option value="">All Brands</option>
                  {dummyBrands.map(brand => <option key={brand} value={brand}>{brand}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Price Range</label>
                <select
                  value={tempFilters.priceRange}
                  onChange={(e) => setTempFilters({...tempFilters, priceRange: e.target.value})}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                >
                  <option value="">All Prices</option>
                  <option value="0-100">&#8377;0 - &#8377;100</option>
                  <option value="100-500">&#8377;100 - &#8377;500</option>
                  <option value="500-2000">&#8377;500+</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Minimum Rating</label>
                <select
                  value={tempFilters.rating}
                  onChange={(e) => setTempFilters({...tempFilters, rating: Number(e.target.value)})}
                  className="w-full px-4 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100 outline-none transition-all"
                >
                  <option value={0}>Any Rating</option>
                  <option value={4}>4 Stars & Up</option>
                  <option value={3}>3 Stars & Up</option>
                </select>
              </div>
            </div>

             <div className="mt-6 flex justify-end">
                <button
                  onClick={applyFilters}
                  className="flex items-center gap-2 px-6 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
                >
                   <Filter size={18}/> Apply Filters
                </button>
              </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="flex items-center justify-between mb-6">
          <p className="text-gray-600">
            Showing <span className="font-semibold text-gray-900">{products?.length}</span> products
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
              <p className="text-gray-600">Loading products...</p>
            </div>
          </div>
        ) : noResultsMessage ? (
          <div className="text-center py-20">
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 inline-block">
              <p className="text-amber-700 font-medium">⚠️ {noResultsMessage}</p>
            </div>
          </div>
        ) : (
          <div className={viewMode === 'grid' 
            ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8' 
            : 'flex flex-col gap-4'
          }>
            {products?.map(product => (
              <ProductCard key={product._id} product={product} viewMode={viewMode} />
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 mt-12">
            <button
              onClick={() => setFilter('pageNumber', Math.max(1, filters.pageNumber - 1))}
              disabled={filters.pageNumber === 1}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={20} />
            </button>
            
            {[...Array(totalPages).keys()].map(x => (
              <button
                key={x + 1}
                onClick={() => setFilter('pageNumber', x + 1)}
                className={`min-w-[40px] px-4 py-2 rounded-lg font-medium transition-all ${
                  x + 1 === filters.pageNumber
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'bg-white border border-gray-200 text-gray-700 hover:bg-gray-50'
                }`}
              >
                {x + 1}
              </button>
            ))}
            
            <button
              onClick={() => setFilter('pageNumber', Math.min(totalPages, filters.pageNumber + 1))}
              disabled={filters.pageNumber === totalPages}
              className="p-2 rounded-lg border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};