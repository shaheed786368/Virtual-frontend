import React from 'react';

const AddProductStep1 = ({ formData, errors, handleInputChange, imageLimitMsg, handleImageUpload, removeImage, categories, subCategories }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-medium text-gray-900">Basic Information</h3>
    {/* Title */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Product Title *</label>
      <input
        type="text"
        value={formData.title}
        onChange={e => handleInputChange(null, 'title', e.target.value)}
        className={`w-full border rounded-lg px-3 py-2 ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
        placeholder="Enter product title"
      />
      {errors.title && <p className="text-red-500 text-sm mt-1">{errors.title}</p>}
    </div>
    {/* Description */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
      <textarea
        value={formData.description}
        onChange={e => handleInputChange(null, 'description', e.target.value)}
        rows={4}
        className={`w-full border rounded-lg px-3 py-2 ${errors.description ? 'border-red-500' : 'border-gray-300'}`}
        placeholder="Describe your product in detail"
      />
      {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description}</p>}
    </div>
    {/* Category & Subcategory */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
        <select
          value={formData.category}
          onChange={e => handleInputChange(null, 'category', e.target.value)}
          className={`w-full border rounded-lg px-3 py-2 ${errors.category ? 'border-red-500' : 'border-gray-300'}`}
        >
          <option value="">Select Category</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Sub Category</label>
        <select
          value={formData.subCategory}
          onChange={e => handleInputChange(null, 'subCategory', e.target.value)}
          className="w-full border border-gray-300 rounded-lg px-3 py-2"
          disabled={!formData.category || subCategories.length === 0}
        >
          <option value="">Select Sub Category</option>
          {subCategories.map(subCat => (
            <option key={subCat} value={subCat}>{subCat}</option>
          ))}
        </select>
      </div>
    </div>
    {/* Images */}
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Product Images</label>
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-6">
        {imageLimitMsg && (
          <div className="text-red-500 text-sm mb-2 text-center">{imageLimitMsg}</div>
        )}
        <input
          type="file"
          multiple
          accept="image/*"
          onChange={handleImageUpload}
          className="hidden"
          id="image-upload"
          disabled={formData.media.images.length >= 4}
        />
        <label htmlFor="image-upload" className="cursor-pointer">
          <div className="text-center">
            <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48">
              <path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8m-12 4h.02" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            <p className="mt-2 text-sm text-gray-600">Click to upload images (max 4)</p>
          </div>
        </label>
      </div>
      {formData.media.images.length > 0 && (
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {formData.media.images.map((imageObj, index) => {
            const imgUrl = typeof imageObj === 'string' ? imageObj : imageObj.url;
            return (
              <div key={index} className="relative">
                <img
                  src={imgUrl}
                  alt={`Product ${index + 1}`}
                  className="object-cover rounded-lg"
                  style={{ width: '120px', height: '120px', minWidth: '120px', minHeight: '120px', maxWidth: '120px', maxHeight: '120px', display: 'block', margin: '0 auto' }}
                />
                <button
                  type="button"
                  onClick={() => removeImage(index)}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs"
                >
                  ×
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  </div>
);

export default AddProductStep1;
