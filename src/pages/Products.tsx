import React, { useState, useEffect } from 'react';
import { Filter, ShoppingCart, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import EnhancedSearch from '../components/EnhancedSearch';

interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  category: string;
  image: string;
  rating: number;
  reviews: number;
  inStock: boolean;
  prescription: boolean;
}

const Products: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('name');
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useCart();

  // Sample data for search suggestions
  const recentSearches = ['Paracetamol', 'Vitamin C', 'Aspirin', 'Ibuprofen', 'Omeprazole'];
  const trendingSearches = ['COVID-19', 'Flu Medicine', 'Pain Relief', 'Antibiotics', 'Diabetes'];
  const searchCategories = ['Pain Relief', 'Vitamins', 'Antibiotics', 'Cold & Flu', 'Skin Care', 'Diabetes', 'Heart Health'];

  const categories = [
    { id: 'all', name: 'All Products' },
    { id: 'pain-relief', name: 'Pain Relief' },
    { id: 'vitamins', name: 'Vitamins & Supplements' },
    { id: 'cold-flu', name: 'Cold & Flu' },
    { id: 'digestive', name: 'Digestive Health' },
    { id: 'skin-care', name: 'Skin Care' },
    { id: 'first-aid', name: 'First Aid' }
  ];

  const sampleProducts: Product[] = [
    {
      id: 1,
      name: 'Paracetamol 500mg',
      description: 'Effective pain reliever and fever reducer. Safe for adults and children over 12.',
      price: 5.99,
      originalPrice: 7.49,
      category: 'pain-relief',
      image: 'https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.8,
      reviews: 124,
      inStock: true,
      prescription: false
    },
    {
      id: 2,
      name: 'Vitamin D3 1000 IU',
      description: 'Essential vitamin for bone health and immune system support.',
      price: 12.99,
      category: 'vitamins',
      image: 'https://images.pexels.com/photos/3683109/pexels-photo-3683109.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      reviews: 89,
      inStock: true,
      prescription: false
    },
    {
      id: 3,
      name: 'Cough Syrup',
      description: 'Fast-acting cough relief formula with natural honey and menthol.',
      price: 8.49,
      originalPrice: 9.99,
      category: 'cold-flu',
      image: 'https://images.pexels.com/photos/3683104/pexels-photo-3683104.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      reviews: 56,
      inStock: true,
      prescription: false
    },
    {
      id: 4,
      name: 'Multivitamin Complex',
      description: 'Complete daily nutrition with essential vitamins and minerals.',
      price: 18.99,
      category: 'vitamins',
      image: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.9,
      reviews: 203,
      inStock: true,
      prescription: false
    },
    {
      id: 5,
      name: 'Ibuprofen 400mg',
      description: 'Anti-inflammatory pain relief for headaches, muscle pain, and fever.',
      price: 7.29,
      category: 'pain-relief',
      image: 'https://images.pexels.com/photos/3683098/pexels-photo-3683098.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.5,
      reviews: 78,
      inStock: true,
      prescription: false
    },
    {
      id: 6,
      name: 'Antacid Tablets',
      description: 'Fast relief from heartburn, acid indigestion, and upset stomach.',
      price: 4.99,
      category: 'digestive',
      image: 'https://images.pexels.com/photos/3683096/pexels-photo-3683096.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.4,
      reviews: 92,
      inStock: true,
      prescription: false
    },
    {
      id: 7,
      name: 'Antihistamine 10mg',
      description: 'Relief from allergies, hay fever, and allergic reactions.',
      price: 9.49,
      category: 'cold-flu',
      image: 'https://images.pexels.com/photos/3683105/pexels-photo-3683105.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.7,
      reviews: 67,
      inStock: false,
      prescription: true
    },
    {
      id: 8,
      name: 'First Aid Antiseptic',
      description: 'Prevents infection in minor cuts, scrapes, and burns.',
      price: 6.79,
      category: 'first-aid',
      image: 'https://images.pexels.com/photos/3683100/pexels-photo-3683100.jpeg?auto=compress&cs=tinysrgb&w=400',
      rating: 4.6,
      reviews: 45,
      inStock: true,
      prescription: false
    }
  ];

  useEffect(() => {
    // Get search query from URL if available
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get('search');
    if (searchParam) {
      setSearchQuery(searchParam);
    }
    setProducts(sampleProducts);
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Our Products
          </h1>
          <p className="text-base text-gray-600">
            Browse our extensive collection of quality medicines and healthcare products
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center">
                <Filter className="w-4 h-4 mr-2" />
                Filters
              </h3>
              
              {/* Search */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Search Products
                </label>
                <EnhancedSearch
                  placeholder="Search medicines..."
                  onSearch={setSearchQuery}
                  recentSearches={recentSearches}
                  trendingSearches={trendingSearches}
                  categories={searchCategories}
                />
              </div>

              {/* Categories */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  {categories.map(category => (
                    <option key={category.id} value={category.id}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Sort */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Sort By
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full px-3 py-1.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                >
                  <option value="name">Name (A-Z)</option>
                  <option value="price-low">Price (Low to High)</option>
                  <option value="price-high">Price (High to Low)</option>
                  <option value="rating">Highest Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:w-3/4">
            <div className="mb-4 flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <p className="text-sm text-gray-600">
                  Showing {sortedProducts.length} of {products.length} products
                </p>
                {searchQuery && (
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-gray-500">Search:</span>
                    <span className="text-sm font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                      "{searchQuery}"
                    </span>
                    <button
                      onClick={() => setSearchQuery('')}
                      className="text-xs text-gray-400 hover:text-gray-600"
                    >
                      ✕
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
              {sortedProducts.map((product, index) => (
                <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden stagger-item card-hover" style={{animationDelay: `${index * 0.1}s`}}>
                  <div className="relative">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-36 object-cover"
                    />
                    {product.originalPrice && (
                      <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-sm font-semibold">
                        SALE
                      </div>
                    )}
                    {product.prescription && (
                      <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded text-xs font-semibold">
                        Rx
                      </div>
                    )}
                    {!product.inStock && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <span className="text-white font-semibold">Out of Stock</span>
                      </div>
                    )}
                  </div>
                  
                  <div className="p-3">
                    <h3 className="text-base font-semibold text-gray-900 mb-1">
                      {product.name}
                    </h3>
                    <p className="text-gray-600 text-xs mb-2 line-clamp-2">
                      {product.description}
                    </p>
                    
                    <div className="flex items-center mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-3 h-3 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-xs text-gray-600 ml-1">
                        {product.rating} ({product.reviews})
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-1">
                        <span className="text-lg font-bold text-blue-600">
                          ${product.price.toFixed(2)}
                        </span>
                        {product.originalPrice && (
                          <span className="text-xs text-gray-500 line-through">
                            ${product.originalPrice.toFixed(2)}
                          </span>
                        )}
                      </div>
                      
                      <button
                        disabled={!product.inStock}
                        onClick={() => {
                          if (product.inStock) {
                            addToCart({
                              id: product.id,
                              name: product.name,
                              price: product.price,
                              image: product.image,
                              prescription: product.prescription
                            });
                          }
                        }}
                        className={`flex items-center space-x-1 px-3 py-1.5 rounded text-sm font-medium transition-all duration-300 ${
                          product.inStock
                            ? 'bg-blue-600 text-white hover:bg-blue-700 btn-animate hover-scale'
                            : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        }`}
                      >
                        <ShoppingCart className={`w-3 h-3 ${product.inStock ? 'animate-bounce-custom' : ''}`} />
                        <span>{product.inStock ? 'Add to Cart' : 'Out of Stock'}</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {sortedProducts.length === 0 && (
              <div className="text-center py-12">
                <p className="text-gray-500 text-lg">
                  No products found matching your criteria.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('all');
                  }}
                  className="mt-4 text-blue-600 hover:text-blue-700 font-medium"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;