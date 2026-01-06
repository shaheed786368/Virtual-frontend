import React from 'react';

const AddProductStep4 = ({ formData, errors, handleInputChange }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-medium text-gray-900">Location & Delivery</h3>
    {/* ...copy location and delivery fields from original step 4... */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
      <textarea
        value={formData.location.address}
        onChange={e => handleInputChange('location', 'address', e.target.value)}
        rows={2}
        className={`w-full border rounded-lg px-3 py-2 ${errors['location.address'] ? 'border-red-500' : 'border-gray-300'}`}
        placeholder="Full address"
      />
      {errors['location.address'] && <p className="text-red-500 text-sm mt-1">{errors['location.address']}</p>}
    </div>
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
        <input
          type="text"
          value={formData.location.city}
          onChange={e => handleInputChange('location', 'city', e.target.value)}
          className={`w-full border rounded-lg px-3 py-2 ${errors['location.city'] ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="City"
        />
        {errors['location.city'] && <p className="text-red-500 text-sm mt-1">{errors['location.city']}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
        <input
          type="text"
          value={formData.location.state}
          onChange={e => handleInputChange('location', 'state', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="State"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Pincode *</label>
        <input
          type="text"
          value={formData.location.pincode}
          onChange={e => handleInputChange('location', 'pincode', e.target.value)}
          className={`w-full border rounded-lg px-3 py-2 ${errors['location.pincode'] ? 'border-red-500' : 'border-gray-300'}`}
          placeholder="Pincode"
        />
        {errors['location.pincode'] && <p className="text-red-500 text-sm mt-1">{errors['location.pincode']}</p>}
      </div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-medium text-gray-900 mb-3">Delivery Options</h4>
      <div className="space-y-3">
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.deliveryOptions.pickup_available}
            onChange={e => handleInputChange('deliveryOptions', 'pickup_available', e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">Pickup available</span>
        </label>
        <label className="flex items-center">
          <input
            type="checkbox"
            checked={formData.deliveryOptions.delivery_available}
            onChange={e => handleInputChange('deliveryOptions', 'delivery_available', e.target.checked)}
            className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          />
          <span className="ml-2 text-sm text-gray-700">Delivery available</span>
        </label>
        {formData.deliveryOptions.delivery_available && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Delivery Fee</label>
            <input
              type="number"
              value={formData.deliveryOptions.delivery_fee}
              onChange={e => handleInputChange('deliveryOptions', 'delivery_fee', parseFloat(e.target.value) || 0)}
              className="w-full border border-gray-300 rounded-lg px-3 py-2"
              placeholder="0"
              min="0"
            />
          </div>
        )}
      </div>
    </div>
  </div>
);

export default AddProductStep4;
