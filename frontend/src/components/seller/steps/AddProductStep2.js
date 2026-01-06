import React from 'react';

const AddProductStep2 = ({ formData, errors, handleInputChange }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-medium text-gray-900">Rental Details</h3>
    {/* ...copy rental details fields from original step 2... */}
    {/* Price per Day */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Price per Day *</label>
        <input
          type="number"
          value={formData.rentalDetails.price_per_day}
          onChange={e => handleInputChange('rentalDetails', 'price_per_day', e.target.value)}
          className={`w-full border rounded-lg px-3 py-2 ${errors['rentalDetails.price_per_day'] ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="0"
          min="0"
        />
        {errors['rentalDetails.price_per_day'] && <p className="text-red-500 text-sm mt-1">{errors['rentalDetails.price_per_day']}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Price per Week</label>
        <input
          type="number"
          value={formData.rentalDetails.price_per_week}
          onChange={e => handleInputChange('rentalDetails', 'price_per_week', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="0"
          min="0"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Price per Month</label>
        <input
          type="number"
          value={formData.rentalDetails.price_per_month}
          onChange={e => handleInputChange('rentalDetails', 'price_per_month', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="0"
          min="0"
        />
      </div>
    </div>
    {/* Currency, Min/Max Rental Period, Security Deposit */}
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Currency</label>
        <select
          value={formData.rentalDetails.currency}
          onChange={e => handleInputChange('rentalDetails', 'currency', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
        >
          <option value="USD">USD ($)</option>
          <option value="EUR">EUR (€)</option>
          <option value="GBP">GBP (£)</option>
          <option value="INR">INR (₹)</option>
        </select>
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Min Rental Period (days)</label>
        <input
          type="number"
          value={formData.rentalDetails.min_rental_period}
          onChange={e => handleInputChange('rentalDetails', 'min_rental_period', parseInt(e.target.value))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          min="1"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Max Rental Period (days)</label>
        <input
          type="number"
          value={formData.rentalDetails.max_rental_period}
          onChange={e => handleInputChange('rentalDetails', 'max_rental_period', parseInt(e.target.value))}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          min="1"
        />
      </div>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Security Deposit</label>
      <input
        type="number"
        value={formData.rentalDetails.security_deposit}
        onChange={e => handleInputChange('rentalDetails', 'security_deposit', e.target.value)}
        className={`w-full border rounded-lg px-3 py-2 ${errors['rentalDetails.security_deposit'] ? 'border-red-500' : 'border-gray-300'}`}
        placeholder="0"
        min="0"
      />
      {errors['rentalDetails.security_deposit'] && <p className="text-red-500 text-sm mt-1">{errors['rentalDetails.security_deposit']}</p>}
      <p className="text-sm text-gray-500 mt-1">Optional security deposit amount</p>
    </div>
  </div>
);

export default AddProductStep2;
