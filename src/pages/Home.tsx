import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Shield, Clock, Users, Star, ChevronLeft, ChevronRight, ShoppingCart } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import ParticleBackground from '../components/ParticleBackground';

const Home: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const { addToCart } = useCart();

  const featuredMedicines = [
    {
      id: 1,
      name: "Paracetamol 500mg",
      description: "Effective pain relief and fever reducer",
      price: "$5.99",
      image: "https://images.pexels.com/photos/3683107/pexels-photo-3683107.jpeg?auto=compress&cs=tinysrgb&w=400",
      discount: "20% OFF"
    },
    {
      id: 2,
      name: "Vitamin D3 Tablets",
      description: "Essential vitamin for bone health",
      price: "$12.99",
      image: "https://images.pexels.com/photos/3683109/pexels-photo-3683109.jpeg?auto=compress&cs=tinysrgb&w=400",
      discount: "15% OFF"
    },
    {
      id: 3,
      name: "Cough Syrup",
      description: "Fast-acting cough relief formula",
      price: "$8.49",
      image: "https://images.pexels.com/photos/3683104/pexels-photo-3683104.jpeg?auto=compress&cs=tinysrgb&w=400",
      discount: "25% OFF"
    }
  ];

  const testimonials = [
    {
      id: 1,
      name: "Sarah Johnson",
      rating: 5,
      comment: "Excellent service and always have the medicines I need. The staff is very knowledgeable and helpful."
    },
    {
      id: 2,
      name: "Michael Chen",
      rating: 5,
      comment: "Great online ordering system and fast delivery. Very convenient for busy schedules."
    },
    {
      id: 3,
      name: "Emma Williams",
      rating: 5,
      comment: "Been using SG Remedies for years. Trustworthy pharmacy with competitive prices."
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredMedicines.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredMedicines.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredMedicines.length) % featuredMedicines.length);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section with Slider */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <ParticleBackground />
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16" style={{zIndex: 2}}>
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 animate-fade-in-up gradient-text">
              Your Health, Our Priority
            </h1>
            <p className="text-lg md:text-xl mb-6 max-w-2xl mx-auto animate-fade-in-up" style={{animationDelay: '0.2s'}}>
              Quality medicines, expert advice, and convenient service - all available 24/7 
              at your trusted neighbourhood pharmacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-in-up" style={{animationDelay: '0.4s'}}>
              <Link
                to="/products"
                className="bg-white text-blue-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all duration-300 inline-flex items-center justify-center text-sm btn-animate hover-lift"
              >
                Browse Medicines
                <ArrowRight className="ml-2 w-4 h-4 animate-pulse-custom" />
              </Link>
              <Link
                to="/order"
                className="border-2 border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-all duration-300 inline-flex items-center justify-center text-sm btn-animate hover-lift"
              >
                Order Online
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Why Choose SG Remedies?
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300 max-w-xl mx-auto">
              We're committed to providing exceptional pharmaceutical services with a personal touch.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg hover:shadow-lg transition-all duration-300 stagger-item card-hover bg-white dark:bg-gray-700 shadow-sm dark:shadow-gray-900">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 animate-float">
                <Shield className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Quality Assured</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                All medicines sourced from authorized distributors with proper certifications and quality checks.
              </p>
            </div>
            
            <div className="text-center p-4 rounded-lg hover:shadow-lg transition-all duration-300 stagger-item card-hover bg-white dark:bg-gray-700 shadow-sm dark:shadow-gray-900">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 animate-float" style={{animationDelay: '0.5s'}}>
                <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">24/7 Service</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Round-the-clock availability for emergency medicines and urgent healthcare needs.
              </p>
            </div>
            
            <div className="text-center p-4 rounded-lg hover:shadow-lg transition-all duration-300 stagger-item card-hover bg-white dark:bg-gray-700 shadow-sm dark:shadow-gray-900">
              <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-3 animate-float" style={{animationDelay: '1s'}}>
                <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Expert Care</h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Professional pharmacists available for consultation and personalized medication advice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Medicines Slider */}
      <section className="py-12 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              Featured Medicines
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300">
              Special offers on essential medicines and healthcare products
            </p>
          </div>

          <div className="relative">
            <div className="overflow-hidden rounded-lg">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {featuredMedicines.map((medicine) => (
                  <div key={medicine.id} className="w-full flex-shrink-0 flex justify-center">
                    <div className="bg-white dark:bg-gray-700 rounded-lg shadow-lg dark:shadow-gray-900 overflow-hidden mx-2 max-w-xs border border-gray-200 dark:border-gray-600 hover:shadow-xl transition-all duration-300 card-hover">
                      <div className="flex flex-col">
                        <div className="w-full h-32 overflow-hidden flex items-center justify-center bg-gray-100 dark:bg-gray-600">
                          <img
                            src={medicine.image}
                            alt={medicine.name}
                            className="object-cover w-full h-full rounded-t-lg transition-transform duration-500 hover:scale-110"
                          />
                        </div>
                        <div className="p-3 flex flex-col justify-center">
                          <div className="bg-red-500 text-white px-2 py-0.5 rounded-full text-xs font-semibold inline-block w-fit mb-2 shadow animate-pulse-custom">
                            {medicine.discount}
                          </div>
                          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-1 truncate">
                            {medicine.name}
                          </h3>
                          <p className="text-gray-600 dark:text-gray-300 text-xs mb-2 line-clamp-2 min-h-[2em]">{medicine.description}</p>
                          <div className="flex items-center justify-between mt-2">
                            <span className="text-lg font-bold text-blue-600 dark:text-blue-400">
                              {medicine.price}
                            </span>
                            <button
                              onClick={() => addToCart({
                                id: medicine.id,
                                name: medicine.name,
                                price: parseFloat(medicine.price.replace('$', '')),
                                image: medicine.image,
                                prescription: false
                              })}
                              className="bg-blue-600 dark:bg-blue-700 text-white px-2 py-1 rounded text-xs font-semibold hover:bg-blue-700 dark:hover:bg-blue-600 transition-all duration-300 shadow flex items-center space-x-1 btn-animate hover-scale"
                            >
                              <ShoppingCart className="w-3 h-3 animate-bounce-custom" />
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
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronLeft className="w-6 h-6 text-gray-600" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-50 transition-colors"
            >
              <ChevronRight className="w-6 h-6 text-gray-600" />
            </button>

            {/* Slider Indicators */}
            <div className="flex justify-center mt-6 space-x-2">
              {featuredMedicines.map((_, index) => (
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

      {/* Testimonials */}
      <section className="py-12 bg-white dark:bg-gray-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-3">
              What Our Customers Say
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300">
              Trusted by thousands of satisfied customers
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                <div className="flex items-center mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">"{testimonial.comment}"</p>
                <p className="font-semibold text-gray-900 dark:text-white text-sm">- {testimonial.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 bg-blue-600 dark:bg-blue-700 text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-3">
            Ready to Get Started?
          </h2>
          <p className="text-lg mb-6 max-w-xl mx-auto">
            Join thousands of satisfied customers who trust SG Remedies for their healthcare needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              to="/auth"
              className="bg-white dark:bg-gray-100 text-blue-600 dark:text-blue-700 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-200 transition-colors text-sm"
            >
              Create Account
            </Link>
            <Link
              to="/contact"
              className="border-2 border-white text-white px-6 py-2 rounded-lg font-semibold hover:bg-white hover:text-blue-600 dark:hover:text-blue-700 transition-colors text-sm"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;