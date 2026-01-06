import React, { useState, useEffect } from 'react';
import sampleProducts from '../../utils/productData';

// API service - easily replaceable with actual API calls
const productService = {
  // For now using sample data, easily replaceable with API calls
  getProductById: async (id) => {
    // TODO: Replace with actual API call
    // return await fetch(`/api/products/${id}`).then(res => res.json());
    return sampleProducts.find(product => product.id === id);
  },
  
  getRelatedProducts: async (category, excludeId) => {
    // TODO: Replace with actual API call
    // return await fetch(`/api/products?category=${category}&exclude=${excludeId}`).then(res => res.json());
    return sampleProducts.filter(product => 
      product.category === category && product.id !== excludeId
    ).slice(0, 4);
  }
};

const ProductDetailsCard = ({ productId, onClose }) => {
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [rentalDays, setRentalDays] = useState(1);

  // Fetch product data - ready for API integration
  useEffect(() => {
    const fetchProductData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // TEMPORARY: Add delay to see loading state (remove this in production)
        await new Promise(resolve => setTimeout(resolve, 3000)); // 3 second delay
        
        // Fetch main product
        const productData = await productService.getProductById(productId);
        if (!productData) {
          throw new Error('Product not found');
        }
        setProduct(productData);
        
        // Fetch related products
        const related = await productService.getRelatedProducts(
          productData.category, 
          productId
        );
        setRelatedProducts(related);
        
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProductData();
    }
  }, [productId]);

  const calculateTotalPrice = () => {
    if (!product) return 0;
    return (product.price * quantity * rentalDays).toFixed(2);
  };

  const handleAddToCart = () => {
    // TODO: Implement cart functionality
    const cartItem = {
      productId: product.id,
      name: product.name,
      price: product.price,
      quantity,
      rentalDays,
      totalPrice: calculateTotalPrice(),
      image: product.images[0]
    };
    console.log('Add to cart:', cartItem);
    // In future: dispatch(addToCart(cartItem));
  };

  const handleContactSeller = () => {
    // TODO: Implement contact seller functionality
    console.log('Contact seller:', product.seller);
  };

  if (loading) {
    console.log('Rendering loading state...');
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-6 sm:p-8 mx-4 max-w-sm w-full">
          <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
            <span className="text-center sm:text-left text-sm sm:text-base">Loading product details...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
        <div className="bg-white rounded-lg p-6 sm:p-8 mx-4 max-w-sm w-full">
          <div className="text-center">
            <h3 className="text-lg font-medium text-red-600 mb-2">Error</h3>
            <p className="text-gray-600 mb-4 text-sm sm:text-base">{error}</p>
            <button
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 transition duration-200"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-2 sm:p-4">
      <div className="bg-white rounded-lg max-w-7xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto mx-2 sm:mx-4">
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-6 border-b sticky top-0 bg-white z-10">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800">Product Details</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 text-2xl sm:text-3xl p-1"
            aria-label="Close modal"
          >
            ×
          </button>
        </div>

        <div className="p-4 sm:p-6">
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 lg:gap-8">
            {/* Image Gallery */}
            <div className="order-1">
              <div className="mb-4">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-64 sm:h-80 lg:h-96 object-cover rounded-lg"
                />
              </div>
              
              {/* Image Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex space-x-2 overflow-x-auto pb-2">
                  {product.images.map((image, index) => (
                    <img
                      key={index}
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className={`flex-shrink-0 w-16 h-16 sm:w-20 sm:h-20 object-cover rounded cursor-pointer border-2 transition-all duration-200 ${
                        selectedImage === index 
                          ? 'border-blue-500 scale-105' 
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => setSelectedImage(index)}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="order-2">
              <div className="mb-6">
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 leading-tight">
                  {product.name}
                </h1>
                <p className="text-gray-600 mb-4 text-sm sm:text-base leading-relaxed">{product.description}</p>
                
                {/* Product Details */}
                <div className="space-y-3 mb-6">
                  <div className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-medium text-gray-700 w-full sm:w-24 mb-1 sm:mb-0">Price:</span>
                    <span className="text-xl sm:text-2xl font-bold text-blue-600">
                      ${product.price}/{product.rentalPeriod}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-medium text-gray-700 w-full sm:w-24 mb-1 sm:mb-0">Category:</span>
                    <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm w-fit">
                      {product.category}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-medium text-gray-700 w-full sm:w-24 mb-1 sm:mb-0">Condition:</span>
                    <span className="capitalize text-gray-600">{product.condition}</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-medium text-gray-700 w-full sm:w-24 mb-1 sm:mb-0">Location:</span>
                    <span className="text-gray-600">{product.location}</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-medium text-gray-700 w-full sm:w-24 mb-1 sm:mb-0">Seller:</span>
                    <span className="text-gray-600">{product.seller}</span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center">
                    <span className="font-medium text-gray-700 w-full sm:w-24 mb-1 sm:mb-0">Status:</span>
                    <span className={`inline-block px-3 py-1 rounded-full text-sm w-fit ${
                      product.availability 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-red-100 text-red-800'
                    }`}>
                      {product.availability ? 'Available' : 'Not Available'}
                    </span>
                  </div>
                </div>
              </div>

              {/* Rental Options */}
              {product.availability && (
                <div className="bg-gray-50 p-4 rounded-lg mb-6">
                  <h3 className="text-lg font-medium mb-4">Rental Options</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Quantity
                      </label>
                      <select
                        value={quantity}
                        onChange={(e) => setQuantity(parseInt(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm sm:text-base"
                      >
                        {[1, 2, 3, 4, 5].map(num => (
                          <option key={num} value={num}>{num}</option>
                        ))}
                      </select>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Rental Days
                      </label>
                      <select
                        value={rentalDays}
                        onChange={(e) => setRentalDays(parseInt(e.target.value))}
                        className="w-full border border-gray-300 rounded px-3 py-2 text-sm sm:text-base"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 14, 30].map(days => (
                          <option key={days} value={days}>
                            {days} {days === 1 ? 'day' : 'days'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4 space-y-2 sm:space-y-0">
                    <span className="text-lg font-medium">Total Price:</span>
                    <span className="text-2xl font-bold text-blue-600">
                      ${calculateTotalPrice()}
                    </span>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
                    <button
                      onClick={handleAddToCart}
                      className="flex-1 bg-blue-500 text-white py-3 px-4 rounded-lg hover:bg-blue-600 transition duration-200 text-sm sm:text-base font-medium"
                    >
                      Add to Cart
                    </button>
                    <button
                      onClick={handleContactSeller}
                      className="flex-1 bg-green-500 text-white py-3 px-4 rounded-lg hover:bg-green-600 transition duration-200 text-sm sm:text-base font-medium"
                    >
                      Contact Seller
                    </button>
                  </div>
                </div>
              )}

              {!product.availability && (
                <div className="bg-red-50 border border-red-200 p-4 rounded-lg mb-6">
                  <p className="text-red-700 text-sm sm:text-base">
                    This item is currently not available for rent.
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-8 sm:mt-12 border-t pt-6 sm:pt-8">
              <h3 className="text-xl sm:text-2xl font-bold text-gray-800 mb-4 sm:mb-6">
                Related Products
              </h3>
              <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <div
                    key={relatedProduct.id}
                    className="border rounded-lg p-3 sm:p-4 hover:shadow-lg transition duration-200 cursor-pointer"
                    onClick={() => {
                      // TODO: Navigate to related product
                      console.log('Navigate to product:', relatedProduct.id);
                    }}
                  >
                    <img
                      src={relatedProduct.images[0]}
                      alt={relatedProduct.name}
                      className="w-full h-32 sm:h-40 object-cover rounded mb-2 sm:mb-3"
                    />
                    <h4 className="font-medium text-gray-800 mb-1 text-sm sm:text-base line-clamp-2">
                      {relatedProduct.name}
                    </h4>
                    <p className="text-blue-600 font-bold text-sm sm:text-base">
                      ${relatedProduct.price}/{relatedProduct.rentalPeriod}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsCard;