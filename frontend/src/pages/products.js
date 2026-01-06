import React, { useState } from 'react';
import ProductCard from '../components/common/productCard';
import ProductDetailsCard from '../components/common/productDetailsCard';
import sampleProducts from '../utils/productData';
import Footer from '../components/common/footer';

const ProductsPage = () => {
  const [selectedProductId, setSelectedProductId] = useState(null);
  const [products] = useState(sampleProducts);
  const [filteredProducts, setFilteredProducts] = useState(sampleProducts);
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 12; // fixed page size — "per page" control removed
  
  // Filter states
  const [filters, setFilters] = useState({
    category: '',
    priceRange: '',
    condition: '',
    location: ''
  });

  // Apply filters whenever filters change
  React.useEffect(() => {
    let filtered = products;

    // Category filter
    if (filters.category) {
      filtered = filtered.filter(product => 
        product.category.toLowerCase() === filters.category.toLowerCase()
      );
    }

    // Price range filter
    if (filters.priceRange) {
      filtered = filtered.filter(product => {
        const price = product.price;
        switch (filters.priceRange) {
          case '0-50':
            return price >= 0 && price <= 50;
          case '50-100':
            return price > 50 && price <= 100;
          case '100-200':
            return price > 100 && price <= 200;
          case '200+':
            return price > 200;
          default:
            return true;
        }
      });
    }

    // Condition filter
    if (filters.condition) {
      filtered = filtered.filter(product => 
        product.condition === filters.condition
      );
    }

    // Location filter
    if (filters.location) {
      filtered = filtered.filter(product => 
        product.location.toLowerCase().includes(filters.location.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
    // Reset to first page when filters change
    setCurrentPage(1);
  }, [filters, products]);

  // No per-page control: page size is fixed, no effect needed

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => ({
      ...prev,
      [filterType]: value
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: '',
      priceRange: '',
      condition: '',
      location: ''
    });
  };

  const handleProductClick = (productId) => {
    setSelectedProductId(productId);
  };

  const handleCloseModal = () => {
    setSelectedProductId(null);
  };

  const handleAddToCart = (product) => {
    console.log('Add to cart:', product);
    // TODO: Implement actual add to cart functionality
  };

  const handleToggleFavorite = (productId) => {
    console.log('Toggle favorite:', productId);
    // TODO: Implement favorite toggle functionality
  };

  // Pagination calculations
  const pageCount = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const safePage = Math.min(currentPage, pageCount);
  const startIndex = (safePage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const displayedProducts = filteredProducts.slice(startIndex, endIndex);
  const pages = Array.from({ length: pageCount }, (_, i) => i + 1);

  return (
    <div className="px-4 py-8">

      <div className='max-w-7xl mx-auto'>

      {/* Filters Section */}
      <div className="mb-8 bg-white p-6 rounded-lg shadow-sm border">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Filter Products</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">All Categories</option>
              <option value="Electronics">Electronics</option>
              <option value="Sports">Sports</option>
              <option value="Fashion">Fashion</option>
              <option value="Tools">Tools</option>
              <option value="Outdoor">Outdoor</option>
              <option value="Music">Music</option>
              <option value="Furniture">Furniture</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Price Range
            </label>
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={filters.priceRange}
              onChange={(e) => handleFilterChange('priceRange', e.target.value)}
            >
              <option value="">Any Price</option>
              <option value="0-50">$0 - $50</option>
              <option value="50-100">$50 - $100</option>
              <option value="100-200">$100 - $200</option>
              <option value="200+">$200+</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Condition
            </label>
            <select 
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={filters.condition}
              onChange={(e) => handleFilterChange('condition', e.target.value)}
            >
              <option value="">Any Condition</option>
              <option value="new">New</option>
              <option value="like-new">Like New</option>
              <option value="good">Good</option>
              <option value="fair">Fair</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Location
            </label>
            <input
              type="text"
              placeholder="Enter location..."
              className="w-full border border-gray-300 rounded px-3 py-2"
              value={filters.location}
              onChange={(e) => handleFilterChange('location', e.target.value)}
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {displayedProducts.map((product) => (
          <div key={product.id} onClick={() => handleProductClick(product.id)}>
            <ProductCard
              product={product}
              onAddToCart={handleAddToCart}
              onToggleFavorite={handleToggleFavorite}
              className="cursor-pointer"
            />
          </div>
        ))}
      </div>

      {/* Pagination + Per-page Controls */}
      {filteredProducts.length > 0 && (
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          {pageCount > 1 && (
            <div className="flex items-center justify-center gap-2">
              <button
                disabled={safePage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                className={`px-3 py-2 rounded border ${safePage === 1 ? 'text-gray-400 border-gray-200 cursor-not-allowed' : 'text-blue-700 border-blue-200 hover:bg-blue-50'}`}
              >
                Previous
              </button>
              {pages.map((p) => (
                <button
                  key={p}
                  onClick={() => setCurrentPage(p)}
                  className={`px-3 py-2 rounded border ${p === safePage ? 'bg-blue-600 text-white border-blue-600' : 'text-blue-700 border-blue-200 hover:bg-blue-50'}`}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={safePage === pageCount}
                onClick={() => setCurrentPage((p) => Math.min(pageCount, p + 1))}
                className={`px-3 py-2 rounded border ${safePage === pageCount ? 'text-gray-400 border-gray-200 cursor-not-allowed' : 'text-blue-700 border-blue-200 hover:bg-blue-50'}`}
              >
                Next
              </button>
            </div>
          )}

          {/* Removed per-page control — page size is fixed */}
        </div>
      )}

      </div>

      {/* Footer */}  
        <div className="mt-12 px-0 py-0">
          <Footer />
        </div>

      {/* Product Details Modal */}
      {selectedProductId && (
        <ProductDetailsCard
          productId={selectedProductId}
          onClose={handleCloseModal}
        />
      )}

      {/* Empty State */}
      {filteredProducts.length === 0 && (
        <div className="text-center py-12">
          <svg
            className="mx-auto h-12 w-12 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <h3 className="mt-2 text-lg font-medium text-gray-900">No products found</h3>
          <p className="mt-1 text-sm text-gray-500">
            {filters.category || filters.priceRange || filters.condition || filters.location
              ? 'Try adjusting your filters to see more results.'
              : 'No products available at the moment.'
            }
          </p>
          {(filters.category || filters.priceRange || filters.condition || filters.location) && (
            <button
              onClick={clearFilters}
              className="mt-4 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-blue-700 bg-blue-100 hover:bg-blue-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
            >
              Clear all filters
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductsPage;