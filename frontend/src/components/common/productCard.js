import React, { useState } from 'react';

const ProductCard = ({ 
  product, 
  onAddToCart, 
  onToggleFavorite, 
  className = "",
  productType = "apartment", // "apartment", "house", "car", "bike"
  index = 0 // index to select different product of same type
}) => {
  const [isImageLoading, setIsImageLoading] = useState(true);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [autoSlideInterval, setAutoSlideInterval] = useState(null);

  // Hardcoded sample data - replace with props from database
  const sampleProducts = [
    // Apartment 1
    {
      id: 1,
      title: "Luxury Downtown Apartment",
      location: "Downtown District, City Center",
      price: 1299,
      originalPrice: 1499,
      currency: "$",
      period: "month",
      rating: 4.8,
      reviewCount: 124,
      images: [
        "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1484154218962-a197022b5858?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["WiFi", "AC", "Parking", "Gym"],
      bedrooms: 2,
      bathrooms: 2,
      area: 850,
      available: true,
      isNew: true,
      discount: 13,
      isFavorite: false,
      category: "Apartment",
      tags: ["Furnished", "Pet Friendly", "Balcony"],
      description: "Modern luxury apartment with stunning city views, premium amenities, and prime location.",
      hostName: "Sarah Johnson",
      hostRating: 4.9,
      instantBook: true,
      lastUpdated: "2 hours ago"
    },
    // House/Home
    {
      id: 2,
      title: "Beautiful Family House",
      location: "Suburban Hills, Green Valley",
      price: 2500,
      originalPrice: 2800,
      currency: "$",
      period: "month",
      rating: 4.9,
      reviewCount: 89,
      images: [
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1583608205776-bfd35f0d9f83?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["Garden", "Garage", "Fireplace", "Pool"],
      bedrooms: 4,
      bathrooms: 3,
      area: 2200,
      available: true,
      isNew: false,
      discount: 11,
      isFavorite: false,
      category: "House",
      tags: ["Family Friendly", "Garden", "Garage"],
      description: "Spacious family home with garden, perfect for families seeking comfort and tranquility.",
      hostName: "Michael Davis",
      hostRating: 4.8,
      instantBook: false,
      lastUpdated: "1 day ago"
    },
    // Car
    {
      id: 3,
      title: "BMW 3 Series Sedan",
      location: "City Car Rental Hub",
      price: 89,
      originalPrice: 105,
      currency: "$",
      period: "day",
      rating: 4.7,
      reviewCount: 256,
      images: [
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1563720223185-11003d516935?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["GPS", "Bluetooth", "AC", "Leather Seats"],
      bedrooms: null,
      bathrooms: null,
      area: null,
      specs: {
        year: "2023",
        fuel: "Gasoline",
        transmission: "Automatic",
        seats: 5
      },
      available: true,
      isNew: true,
      discount: 15,
      isFavorite: false,
      category: "Car",
      tags: ["Luxury", "Automatic", "GPS"],
      description: "Premium BMW sedan with latest features, perfect for business trips and city driving.",
      hostName: "AutoRent Plus",
      hostRating: 4.9,
      instantBook: true,
      lastUpdated: "30 minutes ago"
    },
    // Bike
    {
      id: 4,
      title: "Electric Mountain Bike",
      location: "Adventure Sports Center",
      price: 35,
      originalPrice: 45,
      currency: "$",
      period: "day",
      rating: 4.6,
      reviewCount: 78,
      images: [
        "https://images.unsplash.com/photo-1571068316344-75bc76f77890?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["Electric Motor", "Helmet Included", "Lock", "Repair Kit"],
      bedrooms: null,
      bathrooms: null,
      area: null,
      specs: {
        type: "Electric Mountain Bike",
        battery: "50km range",
        weight: "22kg",
        maxSpeed: "25 km/h"
      },
      available: true,
      isNew: false,
      discount: 22,
      isFavorite: false,
      category: "Bike",
      tags: ["Electric", "Mountain", "Eco-Friendly"],
      description: "High-performance electric mountain bike perfect for outdoor adventures and city commuting.",
      hostName: "BikeShare Co.",
      hostRating: 4.7,
      instantBook: true,
      lastUpdated: "1 hour ago"
    },
    // Apartment 2
    {
      id: 5,
      title: "Cozy Studio Near Beach",
      location: "Coastal Avenue, Seaside",
      price: 899,
      originalPrice: 999,
      currency: "$",
      period: "month",
      rating: 4.5,
      reviewCount: 67,
      images: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1536376072261-38c75010e6c9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1493809842364-78817add7ffb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["WiFi", "AC", "Beach Access", "Balcony"],
      bedrooms: 1,
      bathrooms: 1,
      area: 500,
      available: true,
      isNew: false,
      discount: 10,
      isFavorite: false,
      category: "Apartment",
      tags: ["Beach View", "Furnished", "Pet Friendly"],
      description: "Charming studio apartment with ocean views, walking distance to the beach.",
      hostName: "Emma Wilson",
      hostRating: 4.6,
      instantBook: true,
      lastUpdated: "5 hours ago"
    },
    // House 2
    {
      id: 6,
      title: "Modern Villa with Pool",
      location: "Luxury Estate, Palm Springs",
      price: 3500,
      originalPrice: 4000,
      currency: "$",
      period: "month",
      rating: 5.0,
      reviewCount: 142,
      images: [
        "https://images.unsplash.com/photo-1613490493576-7fde63acd811?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["Pool", "Garden", "Smart Home", "Garage"],
      bedrooms: 5,
      bathrooms: 4,
      area: 3500,
      available: true,
      isNew: true,
      discount: 13,
      isFavorite: false,
      category: "House",
      tags: ["Luxury", "Pool", "Smart Home"],
      description: "Stunning modern villa with infinity pool, perfect for luxury living.",
      hostName: "David Chen",
      hostRating: 5.0,
      instantBook: false,
      lastUpdated: "3 hours ago"
    },
    // Car 2
    {
      id: 7,
      title: "Tesla Model 3 Electric",
      location: "EcoDrive Rentals",
      price: 95,
      originalPrice: 120,
      currency: "$",
      period: "day",
      rating: 4.9,
      reviewCount: 198,
      images: [
        "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1536700503339-1e4b06520771?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["Autopilot", "Supercharger", "Premium Audio", "GPS"],
      bedrooms: null,
      bathrooms: null,
      area: null,
      specs: {
        year: "2024",
        fuel: "Electric",
        transmission: "Automatic",
        seats: 5
      },
      available: true,
      isNew: true,
      discount: 21,
      isFavorite: false,
      category: "Car",
      tags: ["Electric", "Luxury", "Eco-Friendly"],
      description: "Latest Tesla Model 3 with full self-driving capability and premium features.",
      hostName: "GreenDrive Co.",
      hostRating: 4.9,
      instantBook: true,
      lastUpdated: "15 minutes ago"
    },
    // Bike 2
    {
      id: 8,
      title: "Classic City Cruiser",
      location: "Urban Bike Hub",
      price: 20,
      originalPrice: 25,
      currency: "$",
      period: "day",
      rating: 4.4,
      reviewCount: 95,
      images: [
        "https://images.unsplash.com/photo-1485965120184-e220f721d03e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1511994298241-608e28f14fde?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
        "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
      ],
      amenities: ["Basket", "Lock", "Bell", "Lights"],
      bedrooms: null,
      bathrooms: null,
      area: null,
      specs: {
        type: "City Bike",
        gears: "7-speed",
        weight: "15kg",
        frame: "Aluminum"
      },
      available: true,
      isNew: false,
      discount: 20,
      isFavorite: false,
      category: "Bike",
      tags: ["Classic", "City", "Comfortable"],
      description: "Comfortable city bike perfect for daily commuting and leisurely rides.",
      hostName: "CityRide Rentals",
      hostRating: 4.5,
      instantBook: true,
      lastUpdated: "2 hours ago"
    }
  ];

  // Get product by type and index if no specific product passed
  const getProductByType = (type, index = 0) => {
    const typeMap = {
      "apartment": [0, 4],
      "house": [1, 5], 
      "car": [2, 6],
      "bike": [3, 7]
    };
    const indices = typeMap[type.toLowerCase()] || [0];
    const productIndex = indices[index % indices.length];
    return sampleProducts[productIndex];
  };

  // Use passed product data or fallback to sample data based on type and index
  const productData = product || getProductByType(productType, index);

  // Auto-slide functionality on hover
  const startAutoSlide = () => {
    if (productData.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prev) => 
          (prev + 1) % productData.images.length
        );
      }, 1500); // Change image every 1.5 seconds
      setAutoSlideInterval(interval);
    }
  };

  const stopAutoSlide = () => {
    if (autoSlideInterval) {
      clearInterval(autoSlideInterval);
      setAutoSlideInterval(null);
    }
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
    startAutoSlide();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    stopAutoSlide();
    // Reset to first image when mouse leaves
    setCurrentImageIndex(0);
  };

  // Cleanup interval on unmount
  React.useEffect(() => {
    return () => {
      if (autoSlideInterval) {
        clearInterval(autoSlideInterval);
      }
    };
  }, [autoSlideInterval]);

  const handleImageLoad = () => {
    setIsImageLoading(false);
  };

  const handleImageError = () => {
    setIsImageLoading(false);
  };

  const nextImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      (prev + 1) % productData.images.length
    );
  };

  const prevImage = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentImageIndex((prev) => 
      (prev - 1 + productData.images.length) % productData.images.length
    );
  };

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onAddToCart) {
      onAddToCart(productData);
    }
  };

  const handleToggleFavorite = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (onToggleFavorite) {
      onToggleFavorite(productData.id);
    }
  };

  return (
    <div 
      className={`group relative bg-white rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-lg hover:scale-105 transition-all duration-300 overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image Container */}
      <div className="relative h-48 overflow-hidden">
        {/* Main Image */}
        <div className="relative w-full h-full">
          {isImageLoading && (
            <div className="absolute inset-0 bg-gray-100 animate-pulse flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
              </svg>
            </div>
          )}
          
          <img
            src={productData.images[currentImageIndex]}
            alt={productData.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
          
          {/* Image Navigation - Only show on hover */}
          {productData.images.length > 1 && (
            <div className={`absolute bottom-3 left-1/2 transform -translate-x-1/2 flex space-x-1 transition-opacity duration-300 ${
              isHovered ? 'opacity-100' : 'opacity-0'
            }`}>
              {productData.images.map((_, index) => (
                <button
                  key={index}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    setCurrentImageIndex(index);
                  }}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    index === currentImageIndex ? 'bg-white' : 'bg-white/50 hover:bg-white/75'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Simple Badges */}
        <div className="absolute top-3 left-3">
          {productData.discount > 0 && (
            <span className="bg-red-500 text-white text-xs font-medium px-2 py-1 rounded-md">
              -{productData.discount}%
            </span>
          )}
        </div>

        {/* Favorite Button */}
        <button
          onClick={handleToggleFavorite}
          className="absolute top-3 right-3 bg-white/90 hover:bg-white text-gray-600 hover:text-red-500 p-1.5 rounded-full transition-all duration-200"
        >
          <svg 
            className={`w-4 h-4 ${productData.isFavorite ? 'fill-red-500 text-red-500' : 'fill-none'}`}
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title and Location */}
        <div className="block hover:text-blue-600 transition-colors duration-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">
            {productData.title}
          </h3>
        </div>
        
        <div className="flex items-center text-gray-500 text-sm mb-3">
          <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{productData.location}</span>
        </div>

        {/* Rating */}
        <div className="flex items-center mb-3">
          <div className="flex text-yellow-400 mr-2">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.floor(productData.rating) ? 'fill-current' : 'fill-gray-200'}`}
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="text-sm font-medium text-gray-700">{productData.rating}</span>
          <span className="text-sm text-gray-500 ml-1">({productData.reviewCount})</span>
        </div>

        {/* Price and Action */}
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-baseline space-x-2">
              <span className="text-xl font-bold text-gray-900">
                {productData.currency}{productData.price}
              </span>
              {productData.originalPrice > productData.price && (
                <span className="text-sm text-gray-400 line-through">
                  {productData.currency}{productData.originalPrice}
                </span>
              )}
            </div>
            <span className="text-sm text-gray-500">per {productData.period}</span>
          </div>

          <button
            onClick={handleAddToCart}
            disabled={!productData.available}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              productData.available
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {productData.available 
              ? (productData.category === "Car" || productData.category === "Bike" 
                  ? 'Rent' 
                  : 'Book'
                ) 
              : 'Unavailable'
            }
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
