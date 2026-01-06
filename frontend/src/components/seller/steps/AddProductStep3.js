import React from 'react';

const AddProductStep3 = ({ formData, errors, handleInputChange, conditions, categoryFields, dynamicFieldsData, handleDynamicFieldChange }) => {
  
  // Helper function to render field based on type
  const renderField = (field) => {
    const value = dynamicFieldsData[field.key] !== undefined ? dynamicFieldsData[field.key] : field.default;
    const errorKey = `dynamic.${field.key}`;
    const hasError = errors[errorKey];

    switch (field.type) {
      case 'text':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label} {field.required && '*'}
            </label>
            <input
              type="text"
              value={value || ''}
              onChange={e => handleDynamicFieldChange(field.key, e.target.value)}
              className={`w-full border rounded-lg px-3 py-2 ${hasError ? 'border-red-500' : 'border-gray-300'}`}
              placeholder={field.placeholder || ''}
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[errorKey]}</p>}
          </div>
        );

      case 'number':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label} {field.required && '*'}
            </label>
            <input
              type="number"
              value={value || ''}
              onChange={e => handleDynamicFieldChange(field.key, e.target.value)}
              className={`w-full border rounded-lg px-3 py-2 ${hasError ? 'border-red-500' : 'border-gray-300'}`}
              placeholder={field.placeholder || ''}
              min="0"
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[errorKey]}</p>}
          </div>
        );

      case 'select':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label} {field.required && '*'}
            </label>
            <select
              value={value || ''}
              onChange={e => handleDynamicFieldChange(field.key, e.target.value)}
              className={`w-full border rounded-lg px-3 py-2 ${hasError ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="">{field.placeholder || `Select ${field.label}`}</option>
              {field.options && field.options.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[errorKey]}</p>}
          </div>
        );

      case 'boolean':
        return (
          <div key={field.key} className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={value || false}
              onChange={e => handleDynamicFieldChange(field.key, e.target.checked)}
              className="h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              id={field.key}
            />
            <label htmlFor={field.key} className="text-sm font-medium text-gray-700">
              {field.label}
            </label>
          </div>
        );

      case 'list':
        return (
          <div key={field.key}>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              {field.label} {field.required && '*'}
            </label>
            <textarea
              value={Array.isArray(value) ? value.join('\n') : ''}
              onChange={e => {
                const items = e.target.value.split('\n').filter(item => item.trim() !== '');
                handleDynamicFieldChange(field.key, items);
              }}
              rows={3}
              className={`w-full border rounded-lg px-3 py-2 ${hasError ? 'border-red-500' : 'border-gray-300'}`}
              placeholder={field.placeholder || 'Enter items, one per line'}
            />
            {hasError && <p className="text-red-500 text-sm mt-1">{errors[errorKey]}</p>}
            <p className="text-sm text-gray-500 mt-1">Enter each item on a new line</p>
          </div>
        );

      default:
        return null;
    }
  };

  // Group boolean fields separately for better layout
  const booleanFields = categoryFields.filter(f => f.type === 'boolean');
  const otherFields = categoryFields.filter(f => f.type !== 'boolean');

  return (
    <div className="space-y-6">
      <h3 className="text-lg font-medium text-gray-900">Item Details</h3>
      
      {categoryFields.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-gray-500">Please select a category in Step 1 to see relevant fields</p>
        </div>
      ) : (
        <>
          {/* Render non-boolean fields in a grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {otherFields.map(field => renderField(field))}
          </div>

          {/* Render boolean fields */}
          {booleanFields.length > 0 && (
            <div className="space-y-3 border-t pt-4">
              <p className="text-sm font-medium text-gray-700">Additional Options</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {booleanFields.map(field => renderField(field))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AddProductStep3;
