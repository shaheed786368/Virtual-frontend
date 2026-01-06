import React from 'react';
import Footer from '../components/common/footer';
import OfferSlider from '../components/common/offerSlider';
import ProductCard from '../components/common/productCard';
import CustomerCard from '../components/common/customerCard';
import Statistics from '../components/common/statistics';
import OurPartners from '../components/common/ourPartners';

const HomePage = () => {
  return (
    <div className="w-full mx-auto">
        
        <div className = "px-4 py-4">
        <OfferSlider />
      </div>

        {/* product cards  */}
        <div className="my-8 px-4 py-4">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">All Categories</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <ProductCard productType="apartment" index={0} />
            <ProductCard productType="house" index={0} />
            <ProductCard productType="car" index={0} />
            <ProductCard productType="bike" index={0} />
            <ProductCard productType="apartment" index={1} />
            <ProductCard productType="house" index={1} />
            <ProductCard productType="car" index={1} />
            <ProductCard productType="bike" index={1} />
          </div>
        </div>

        {/* Statistics Section */}
        <div className="my-12">
          <Statistics />
        </div>

        {/* customer reviews */}
        <div className="my-12">
          <CustomerCard />
        </div>

        <OurPartners />

       {/* Footer */}  
        <div className="mt-12 px-0 py-0">
          <Footer />
        </div>
    </div>
  )
};

export default HomePage;
