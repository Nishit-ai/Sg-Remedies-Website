import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star, ShoppingCart, Clock, Award } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

const Featured: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { addToCart } = useCart();

  const featuredProducts = [
    {
      id: 1,
      name: 'Premium Multivitamin Complex',
      description: 'Complete daily nutrition with 23 essential vitamins and minerals. Specially formulated for optimal absorption and maximum health benefits.',
      price: 24.99,
      originalPrice: 34.99,
      discount: '30% OFF',
      image: 'https://images.pexels.com/photos/3786157/pexels-photo-3786157.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.9,
      reviews: 847,
      features: ['High Potency Formula', 'Easy to Swallow', 'Third-Party Tested', 'Non-GMO'],
      limitedTime: true
    },
    {
      id: 2,
      name: 'Advanced Pain Relief Gel',
      description: 'Fast-acting topical gel for muscle and joint pain. Provides up to 8 hours of relief with cooling menthol formula.',
      price: 16.99,
      originalPrice: 21.99,
      discount: '25% OFF',
      image: 'https://images.pexels.com/photos/3683092/pexels-photo-3683092.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.8,
      reviews: 523,
      features: ['8-Hour Relief', 'Non-Greasy Formula', 'Cooling Effect', 'Fast Absorption'],
      limitedTime: true
    },
    {
      id: 3,
      name: 'Immune Support Bundle',
      description: 'Comprehensive immune system support with Vitamin C, Zinc, and Elderberry. Perfect for seasonal protection.',
      price: 32.99,
      originalPrice: 45.99,
      discount: '35% OFF',
      image: 'https://images.pexels.com/photos/3683109/pexels-photo-3683109.jpeg?auto=compress&cs=tinysrgb&w=600',
      rating: 4.7,
      reviews: 692,
      features: ['Triple Action Formula', '3-Month Supply', 'Clinically Proven', 'Natural Ingredients'],
      limitedTime: false
    }
  ];

  const bestSellers = [
    {
      id: 4,
      name: 'Omega-3 Fish Oil',
      price: 19.99,
      image: 'https://images.pexels.com/photos/3683111/pexels-photo-3683111.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.8,
      reviews: 1234
    },
    {
      id: 5,
      name: 'Probiotic Complex',
      price: 28.99,
      image: 'https://images.pexels.com/photos/3786114/pexels-photo-3786114.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.9,
      reviews: 856
    },
    {
      id: 6,
      name: 'Calcium + D3',
      price: 15.99,
      image: 'https://images.pexels.com/photos/3683108/pexels-photo-3683108.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.7,
      reviews: 445
    },
    {
      id: 7,
      name: 'Magnesium Supplement',
      price: 12.99,
      image: 'https://images.pexels.com/photos/3786155/pexels-photo-3786155.jpeg?auto=compress&cs=tinysrgb&w=300',
      rating: 4.6,
      reviews: 623
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredProducts.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredProducts.length) % featuredProducts.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Featured Products
            </h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Discover our handpicked selection of premium health products with exclusive offers
            </p>
          </div>
        </div>
      </div>

      {/* Featured Products Slider */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Special Offers
            </h2>
            <p className="text-lg text-gray-600">
              Limited-time deals on our most popular health products
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredProducts.map((product) => (
                  <div key={product.id} className="w-full flex-shrink-0">
                    <div className="bg-white rounded-lg shadow-lg overflow-hidden mx-2">
                      <div className="md:flex">
                        <div className="md:w-1/2 relative">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-64 md:h-96 object-cover"
                          />
                          <div className="absolute top-4 left-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            {product.discount}
                          </div>
                          {product.limitedTime && (
                            <div className="absolute top-4 right-4 bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center">
                              <Clock className="w-4 h-4 mr-1" />
                              Limited Time
                            </div>
                          )}
                        </div>
                        <div className="md:w-1/2 p-8 flex flex-col justify-center">
                          <div className="flex items-center mb-4">
                            <Award className="w-5 h-5 text-yellow-500 mr-2" />
                            <span className="text-sm font-semibold text-yellow-600">FEATURED PRODUCT</span>
                          </div>
                          
                          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
                            {product.name}
                          </h3>
                          
                          <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                            {product.description}
                          </p>

                          <div className="flex items-center mb-4">
                            <div className="flex items-center mr-4">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-5 h-5 ${
                                    i < Math.floor(product.rating)
                                      ? 'text-yellow-400 fill-current'
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <span className="text-gray-600">
                              {product.rating} ({product.reviews.toLocaleString()} reviews)
                            </span>
                          </div>

                          <div className="mb-6">
                            <h4 className="font-semibold text-gray-900 mb-2">Key Features:</h4>
                            <ul className="grid grid-cols-2 gap-2">
                              {product.features.map((feature, index) => (
                                <li key={index} className="text-sm text-gray-600 flex items-center">
                                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-2"></div>
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="text-3xl font-bold text-blue-600">
                                ${product.price}
                              </span>
                              <span className="text-lg text-gray-500 line-through ml-2">
                                ${product.originalPrice}
                              </span>
                              <div className="text-sm text-green-600 font-semibold">
                                You save ${(product.originalPrice - product.price).toFixed(2)}
                              </div>
                            </div>
                            <button 
                              onClick={() => addToCart({
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.image,
                                prescription: false
                              })}
                              className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center space-x-2"
                            >
                              <ShoppingCart className="w-5 h-5" />
                              <span>Add to Cart</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-3 shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            {/* Slider Indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {featuredProducts.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    index === currentSlide ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Best Sellers */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Best Sellers
            </h2>
            <p className="text-lg text-gray-600">
              Our most popular products trusted by thousands of customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {bestSellers.map((product) => (
              <div key={product.id} className="bg-white rounded-lg shadow-sm hover:shadow-lg transition-shadow overflow-hidden border">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center mb-3">
                    <div className="flex items-center mr-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`w-4 h-4 ${
                            i < Math.floor(product.rating)
                              ? 'text-yellow-400 fill-current'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-gray-600">
                      ({product.reviews.toLocaleString()})
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-blue-600">
                      ${product.price}
                    </span>
                    <button 
                      onClick={() => addToCart({
                        id: product.id,
                        name: product.name,
                        price: product.price,
                        image: product.image,
                        prescription: false
                      })}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Don't Miss Out on These Deals!
          </h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Limited-time offers on premium health products. Shop now and save big on your health essentials.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Shop All Featured Products
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              View All Categories
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Featured;