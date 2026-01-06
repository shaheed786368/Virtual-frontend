import React from 'react';

const AddProductStep5 = ({ formData, errors, handleInputChange, contactMethods, handleTagAdd, removeTag }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-medium text-gray-900">Contact Information</h3>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Contact Number *</label>
      <input
        type="tel"
        value={formData.contactInfo.contact_number}
        onChange={e => handleInputChange('contactInfo', 'contact_number', e.target.value)}
        className={`w-full border rounded-lg px-3 py-2 ${errors['contactInfo.contact_number'] ? 'border-red-500' : 'border-gray-300'}`}
        placeholder="Phone number"
      />
      {errors['contactInfo.contact_number'] && <p className="text-red-500 text-sm mt-1">{errors['contactInfo.contact_number']}</p>}
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Contact Method</label>
      <select
        value={formData.contactInfo.preferred_contact_method}
        onChange={e => handleInputChange('contactInfo', 'preferred_contact_method', e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2"
      >
        {contactMethods.map(method => (
          <option key={method} value={method}>
            {method.charAt(0).toUpperCase() + method.slice(1).replace('_', ' ')}
          </option>
        ))}
      </select>
    </div>
    <div className="space-y-4">
      <h4 className="font-medium text-gray-900">Terms & Policies</h4>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Usage Restrictions</label>
        <textarea
          value={formData.terms.usage_restrictions}
          onChange={e => handleInputChange('terms', 'usage_restrictions', e.target.value)}
          rows={3}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="Any restrictions on how the item can be used"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Cancellation Policy</label>
        <textarea
          value={formData.terms.cancellation_policy}
          onChange={e => handleInputChange('terms', 'cancellation_policy', e.target.value)}
          rows={2}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="Cancellation terms and conditions"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Damage Policy</label>
        <textarea
          value={formData.terms.damage_policy}
          onChange={e => handleInputChange('terms', 'damage_policy', e.target.value)}
          rows={2}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          placeholder="Policy for damages and repairs"
        />
      </div>
    </div>
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Tags (comma separated)</label>
      <input
        type="text"
        onKeyPress={e => {
          if (e.key === 'Enter' || e.key === ',') {
            e.preventDefault();
            const tag = e.target.value.trim();
            if (tag) {
              handleTagAdd(tag);
              e.target.value = '';
            }
          }
        }}
        className="w-full border border-gray-300 rounded-lg px-3 py-2"
        placeholder="Add tags (press Enter or comma to add)"
      />
      {formData.tags.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {formData.tags.map((tag, index) => (
            <span
              key={index}
              className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
            >
              {tag}
              <button
                type="button"
                onClick={() => removeTag(index)}
                className="ml-1 text-blue-600 hover:text-blue-800"
              >
                ×
              </button>
            </span>
          ))}
        </div>
      )}
    </div>
  </div>
);

export default AddProductStep5;
