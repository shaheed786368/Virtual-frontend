import React from 'react';

// Preview shows only the fields that were asked in Step 3 (category-driven fields).
// If `categoryFields` is empty, we fall back to rendering any existing keys in `formData.itemDetails`.
const AddProductPreview = ({ formData, categoryFields = [], dynamicFieldsData = {} }) => (
  <div className="space-y-6">
    <h3 className="text-lg font-medium text-gray-900">Preview Product</h3>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Basic Info</h4>
      <div><b>Title:</b> {formData.title}</div>
      <div><b>Description:</b> {formData.description}</div>
      <div><b>Category:</b> {formData.category}</div>
      <div><b>Subcategory:</b> {formData.subCategory}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Rental Details</h4>
      <div><b>Price/Day:</b> {formData.rentalDetails.price_per_day}</div>
      <div><b>Price/Week:</b> {formData.rentalDetails.price_per_week}</div>
      <div><b>Price/Month:</b> {formData.rentalDetails.price_per_month}</div>
      <div><b>Currency:</b> {formData.rentalDetails.currency}</div>
      <div><b>Min Rental Period:</b> {formData.rentalDetails.min_rental_period}</div>
      <div><b>Max Rental Period:</b> {formData.rentalDetails.max_rental_period}</div>
      <div><b>Security Deposit:</b> {formData.rentalDetails.security_deposit}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Item Details</h4>
      {/* If categoryFields are provided, show only those asked fields in the preview. */}
      {Array.isArray(categoryFields) && categoryFields.length > 0 ? (
        categoryFields.map(field => {
          const key = field.key;
          const label = field.label || key;
          const rawValue = (dynamicFieldsData && dynamicFieldsData[key] !== undefined) ? dynamicFieldsData[key] : (formData.itemDetails && formData.itemDetails[key] !== undefined ? formData.itemDetails[key] : field.default);
          // If the field type is boolean, show Yes/No explicitly
          let displayValue;
          if (field.type === 'boolean' || typeof rawValue === 'boolean') {
            displayValue = rawValue ? 'Yes' : 'No';
          } else {
            displayValue = Array.isArray(rawValue) ? rawValue.join(', ') : (rawValue && typeof rawValue === 'object' ? JSON.stringify(rawValue) : rawValue);
          }
          const formatLabel = (s) => s ? s.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ').replace(/\s+/g, ' ').trim().replace(/(^|\s)\S/g, l => l.toUpperCase()) : s;
          return (
            <div key={key}><b>{field.label ? field.label : formatLabel(label)}:</b> {displayValue || '—'}</div>
          );
        })
      ) : (
        // Fallback: show any keys present in itemDetails (keeps previous behavior)
        formData.itemDetails && Object.keys(formData.itemDetails).length > 0 ? (
          Object.entries(formData.itemDetails).map(([key, value]) => {
            // If the value is a boolean, show Yes/No
            const displayValue = (typeof value === 'boolean') ? (value ? 'Yes' : 'No') : (Array.isArray(value) ? value.join(', ') : (value && typeof value === 'object' ? JSON.stringify(value) : value));
            const formatLabel = (s) => s ? s.replace(/([A-Z])/g, ' $1').replace(/[_-]/g, ' ').replace(/\s+/g, ' ').trim().replace(/(^|\s)\S/g, l => l.toUpperCase()) : s;
            return (
              <div key={key}><b>{formatLabel(key)}:</b> {displayValue || '—'}</div>
            );
          })
        ) : (
          <div>No item details provided</div>
        )
      )}
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Location</h4>
      <div><b>Address:</b> {formData.location.address}</div>
      <div><b>City:</b> {formData.location.city}</div>
      <div><b>State:</b> {formData.location.state}</div>
      <div><b>Pincode:</b> {formData.location.pincode}</div>
      <div><b>Latitude:</b> {formData.location.latitude}</div>
      <div><b>Longitude:</b> {formData.location.longitude}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Delivery Options</h4>
      <div><b>Pickup Available:</b> {formData.deliveryOptions.pickup_available ? 'Yes' : 'No'}</div>
      <div><b>Delivery Available:</b> {formData.deliveryOptions.delivery_available ? 'Yes' : 'No'}</div>
      <div><b>Delivery Fee:</b> {formData.deliveryOptions.delivery_fee}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Contact Info</h4>
      <div><b>Owner ID:</b> {formData.contactInfo.owner_id}</div>
      <div><b>Contact Number:</b> {formData.contactInfo.contact_number}</div>
      <div><b>Preferred Contact Method:</b> {formData.contactInfo.preferred_contact_method}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Terms</h4>
      <div><b>Usage Restrictions:</b> {formData.terms.usage_restrictions}</div>
      <div><b>Cancellation Policy:</b> {formData.terms.cancellation_policy}</div>
      <div><b>Damage Policy:</b> {formData.terms.damage_policy}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Tags</h4>
      <div>{formData.tags && formData.tags.length > 0 ? formData.tags.join(', ') : 'None'}</div>
    </div>
    <div className="bg-gray-50 p-4 rounded-lg">
      <h4 className="font-semibold mb-2">Images</h4>
      <div className="flex flex-wrap gap-2">
        {formData.media.images && formData.media.images.length > 0 ? (
          formData.media.images.map((img, idx) => {
            const imgUrl = typeof img === 'string' ? img : img.url;
            return <img key={idx} src={imgUrl} alt={`Preview ${idx+1}`} style={{ width: 80, height: 80, objectFit: 'cover', borderRadius: 8 }} />;
          })
        ) : (
          <span>No images uploaded</span>
        )}
      </div>
    </div>
  </div>
);

export default AddProductPreview;
