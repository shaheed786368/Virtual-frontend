import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import AddProductStep1 from './steps/AddProductStep1';
import AddProductStep2 from './steps/AddProductStep2';
import AddProductStep3 from './steps/AddProductStep3';
import AddProductStep4 from './steps/AddProductStep4';
import AddProductStep5 from './steps/AddProductStep5';
import AddProductPreview from './steps/AddProductPreview';
import Toast from '../common/Toast';

// API service - integrated with Cloudinary backend
const productService = {
  // Get Cloudinary upload signature from backend
  getUploadSignature: async () => {
    try {
      const response = await fetch('/api/items/media/sign', {
        method: 'GET',
        headers: { 'Accept': 'application/json' }
      });
      if (!response.ok) {
        const errorText = await response.text();
        console.error('Signature API error response:', errorText);
        throw new Error(`Failed to get upload signature: ${response.status} ${errorText}`);
      }
      const signature = await response.json();
      console.log('Got signature from backend:', signature);
      return signature;
    } catch (error) {
      console.error('Signature API error:', error);
      throw error;
    }
  },

  // Upload image to Cloudinary using signature
  uploadImageToCloudinary: async (file, signature) => {
    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('api_key', signature.api_key);
      formData.append('timestamp', signature.timestamp);
      formData.append('signature', signature.signature);
      formData.append('folder', signature.folder);
      
      // Add any additional parameters that were signed
      if (signature.public_id) {
        formData.append('public_id', signature.public_id);
      }
      if (signature.eager) {
        formData.append('eager', signature.eager);
      }

      console.log('Uploading to Cloudinary with signature:', signature);

      const response = await fetch(`https://api.cloudinary.com/v1_1/${signature.cloud_name}/image/upload`, {
        method: 'POST',
        body: formData
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('Cloudinary error response:', errorText);
        throw new Error(`Cloudinary upload failed: ${response.status} ${errorText}`);
      }
      
      const result = await response.json();
      console.log('Cloudinary upload success:', result);
      return result;
    } catch (error) {
      console.error('Cloudinary upload error:', error);
      throw error;
    }
  },

  addProduct: async (productData) => {
    function toSnakeCase(obj) {
      if (Array.isArray(obj)) {
        return obj.map(toSnakeCase);
      } else if (obj && typeof obj === 'object') {
        return Object.fromEntries(
          Object.entries(obj).map(([key, value]) => [
            key.replace(/[A-Z]/g, letter => `_${letter.toLowerCase()}`),
            toSnakeCase(value)
          ])
        );
      }
      return obj;
    }

    try {
      const snakeData = toSnakeCase(productData);
      console.log("before api" , productData);
      
      // Log the final snake-cased payload for debugging before sending
      if (process.env.NODE_ENV !== 'production') console.log('snakeData ->', JSON.stringify(snakeData, null, 2));

      const response = await fetch('/api/items/', {
        method: 'POST',
        headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify(snakeData)
      });

      if (!response.ok) {
        // Try to extract server error message for better debugging
        let errorText = '';
        try {
          errorText = await response.text();
        } catch (e) {
          errorText = `Status ${response.status}`;
        }
        console.error('Add product API error response:', errorText);
        throw new Error(`Failed to add product: ${errorText}`);
      }

      const data = await response.json();
      return { success: true, ...data };
    } catch (error) {
      console.error('API error:', error);
      return { success: false, error: error.message };
    }
  }
};

const AddProduct = ({ onClose, onProductAdded, isModal = false }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [subCategories, setSubCategories] = useState([]);
  const [categoryFields, setCategoryFields] = useState([]);
  const [dynamicFieldsData, setDynamicFieldsData] = useState({});
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    subCategory: '',

    rentalDetails: {
      price_per_day: '',
      price_per_week: '',
      price_per_month: '',
      currency: 'USD',
      min_rental_period: 1,
      max_rental_period: 30,
      security_deposit: ''
    },

    itemDetails: {
      condition: '',
      brand: '',
      model: '',
      color: '',
      dimensions: '',
      weight: ''
    },

    media: {
      images: [],
      videos: []
    },

    location: {
      address: '',
      city: '',
      state: '',
      pincode: '',
      latitude: '',
      longitude: ''
    },

    deliveryOptions: {
      pickup_available: true,
      delivery_available: false,
      delivery_fee: 0
    },

    contactInfo: {
      owner_id: 'seller_123',
      contact_number: '',
      preferred_contact_method: 'phone'
    },

    // Use snake_case to align with backend & preview component
    terms: {
      usage_restrictions: '',
      cancellation_policy: '',
      damage_policy: ''
    },

    tags: [],
    status: 'active'
  });

  // 2 Rental details
  // 3 Item details
  // 4 Location & delivery
  // 5 Contact / Terms / Tags
  // 6 Preview (read-only) + Submit
  const [currentStep, setCurrentStep] = useState(1);
  const [errors, setErrors] = useState({});
  const [imageLimitMsg, setImageLimitMsg] = useState('');
  const [toast, setToast] = useState({ message: '', type: 'success' });

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') handleClose();
    };

    if (isModal) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      if (isModal) {
        document.removeEventListener('keydown', handleEscape);
        document.body.style.overflow = 'unset';
      }
    };
  }, [isModal]);

  const categories = [
    'House' , 'Bike' , 'Camera', 'Car', 'Electronics', 'Furniture', 'SportsEquipment' ,
    'EventAndParty' ,'Miscellaneous'
  ];

  const conditions = ['New', 'Like New', 'Good', 'Fair', 'Poor'];
  const contactMethods = ['phone', 'email', 'whatsapp', 'in_app'];

  // Fetch category details when category changes
  useEffect(() => {
    const fetchCategoryDetails = async () => {
      if (!formData.category) {
        setSubCategories([]);
        setCategoryFields([]);
        setDynamicFieldsData({});
        return;
      }

      try {
  const response = await fetch(`/api/items/categories?category=${encodeURIComponent(formData.category)}`);
        if (!response.ok) {
          throw new Error('Failed to fetch category details');
        }
        const data = await response.json();

        
        // Set subcategories
        setSubCategories(data.subCategories || []);
        
        // Set dynamic fields
        setCategoryFields(data.fields || []);

        // Initialize dynamic fields data with default values
        const initialDynamicData = {};
        (data.fields || []).forEach(field => {
          initialDynamicData[field.key] = field.default;
        });
        setDynamicFieldsData(initialDynamicData);

        // Also merge initial dynamic data into itemDetails so Preview (which reads formData)
        // shows dynamic fields immediately when category changes.
        setFormData(prev => ({
          ...prev,
          itemDetails: { ...prev.itemDetails, ...initialDynamicData }
        }));
        
        // Reset subcategory when category changes
        setFormData(prev => ({ ...prev, subCategory: '' }));
      } catch (error) {
        console.error('Error fetching category details:', error);
        showToast('Failed to load category details', 'error');
      }
    };

    fetchCategoryDetails();
  }, [formData.category]);

  const handleClose = () => {
    if (onClose) onClose();
    else navigate('/seller');
  };

  const handleInputChange = (section, field, value) => {
    if (section) {
      setFormData(prev => ({
        ...prev,
        [section]: { ...prev[section], [field]: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }

    if (errors[`${section}.${field}`] || errors[field]) {
      setErrors(prev => ({ ...prev, [`${section}.${field}`]: '', [field]: '' }));
    }
  };

  const handleDynamicFieldChange = (fieldKey, value) => {
    setDynamicFieldsData(prev => ({
      ...prev,
      [fieldKey]: value
    }));
  };

  // Keep formData.itemDetails in sync with dynamicFieldsData so the preview (read-only)
  // always reflects current values entered in Step 3. This ensures the preview shows
  // backend-driven dynamic fields as they change.
  useEffect(() => {
    setFormData(prev => ({
      ...prev,
      itemDetails: { ...prev.itemDetails, ...dynamicFieldsData }
    }));
  }, [dynamicFieldsData]);


  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    let limitExceeded = false;

    setFormData(prev => {
      const existingFiles = prev.media.images || [];
      const existingMeta = existingFiles.map(img => typeof img === 'string' ? { url: img, name: '', size: 0 } : img);
      const newFiles = [];

      files.forEach(file => {
        const isDuplicate = existingMeta.some(meta => meta.name === file.name && meta.size === file.size);
        if (!isDuplicate && existingMeta.length + newFiles.length < 4) newFiles.push({ url: URL.createObjectURL(file), name: file.name, size: file.size });
        else if (!isDuplicate && existingMeta.length + newFiles.length >= 4) limitExceeded = true;
      });

      const allImages = [...existingMeta, ...newFiles].slice(0, 4);
      return { ...prev, media: { ...prev.media, images: allImages } };
    });

    if (limitExceeded || files.length + (formData.media.images?.length || 0) > 4) {
      setImageLimitMsg('You can upload a maximum of 4 images.');
      setTimeout(() => setImageLimitMsg(''), 3000);
    }

    e.target.value = null;
  };

  const removeImage = (index) => {
    setFormData(prev => ({
      ...prev,
      media: { ...prev.media, images: prev.media.images.filter((_, i) => i !== index) }
    }));
  };

  const handleTagAdd = (tag) => {
    if (tag && !formData.tags.includes(tag)) {
      setFormData(prev => ({ ...prev, tags: [...prev.tags, tag] }));
    }
  };

  const removeTag = (tagIndex) => {
    setFormData(prev => ({ ...prev, tags: prev.tags.filter((_, i) => i !== tagIndex) }));
  };

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast({ message: '', type }), 3000);
  };

  const validateStep = (step) => {
    const newErrors = {};
    switch (step) {
      case 1:
        if (!formData.title.trim()) newErrors.title = 'Title is required';
        if (!formData.description.trim()) newErrors.description = 'Description is required';
        if (!formData.category) newErrors.category = 'Category is required';
        break;
      case 2:
        if (!formData.rentalDetails.price_per_day) newErrors['rentalDetails.price_per_day'] = 'Daily price is required';
        if (formData.rentalDetails.security_deposit && formData.rentalDetails.security_deposit < 0) newErrors['rentalDetails.security_deposit'] = 'Security deposit cannot be negative';
        break;
      case 3:
        // Validate dynamic fields based on category
        categoryFields.forEach(field => {
          if (field.required && !dynamicFieldsData[field.key]) {
            newErrors[`dynamic.${field.key}`] = `${field.label} is required`;
          }
        });
        break;
      case 4:
        if (!formData.location.address.trim()) newErrors['location.address'] = 'Address is required';
        if (!formData.location.city.trim()) newErrors['location.city'] = 'City is required';
        if (!formData.location.pincode.trim()) newErrors['location.pincode'] = 'Pincode is required';
        break;
      case 5:
        if (!formData.contactInfo.contact_number.trim()) newErrors['contactInfo.contact_number'] = 'Contact number is required';
        break;
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (currentStep < 6) {
      if (!validateStep(currentStep)) return; // Validate all editable steps (1-5)
      const next = currentStep + 1;
      if (process.env.NODE_ENV !== 'production') console.log('[AddProduct] Moving from step', currentStep, 'to', next);
      setCurrentStep(next);
    }
  };
  const handlePrevious = () => setCurrentStep(prev => prev - 1);

  const handleSubmit = async () => {
    if (process.env.NODE_ENV !== 'production') console.log('[AddProduct] handleSubmit invoked at step', currentStep);
    if (currentStep !== 6) {
      if (process.env.NODE_ENV !== 'production') console.warn('[AddProduct] Prevented submission before preview step.');
      return; // Only final step submits
    }
    // No new validation; contact info validated on step 5 already
    setLoading(true);

    try {
      let images = formData.media.images || [];
      const uploadedUrls = [];

      // Upload images to Cloudinary
      for (let img of images) {
        if (typeof img !== 'string') {
          // This is a new file that needs to be uploaded
          showToast('Uploading images...', 'info');
          
          // Get upload signature from backend
          const signature = await productService.getUploadSignature();
          
          // Convert blob URL to actual file
          const blob = await fetch(img.url).then(r => r.blob());
          const file = new File([blob], img.name, { type: blob.type });
          
          // Upload to Cloudinary
          const cloudinaryResponse = await productService.uploadImageToCloudinary(file, signature);
          
          if (cloudinaryResponse) {
            // Push a rich object (Cloudinary response) so backend Media.from_payload
            // can extract public_id, secure_url and other metadata. If we only
            // send a string URL we lose public_id which is needed for discarding
            // media later.
            uploadedUrls.push({
              public_id: cloudinaryResponse.public_id,
              secure_url: cloudinaryResponse.secure_url || cloudinaryResponse.url,
              url: cloudinaryResponse.secure_url || cloudinaryResponse.url,
              format: cloudinaryResponse.format,
              width: cloudinaryResponse.width,
              height: cloudinaryResponse.height,
              bytes: cloudinaryResponse.bytes,
              resource_type: cloudinaryResponse.resource_type,
              type: cloudinaryResponse.type
            });
          } else {
            throw new Error('Cloudinary upload did not return a valid response');
          }
        } else {
          // This is already an uploaded image URL
          uploadedUrls.push(img);
        }
      }

      // Build cleaned itemDetails with only generic keys accepted by backend ItemDetails
      const genericItemDetailKeys = ['condition', 'brand', 'model', 'color', 'dimensions', 'weight'];
      const cleanedItemDetails = genericItemDetailKeys.reduce((acc, key) => {
        const val = formData.itemDetails?.[key];
        acc[key] = val !== undefined ? val : '';
        return acc;
      }, {});

      // Coerce rental numbers to numbers (empty -> 0) to match backend expectations
      const rd = formData.rentalDetails || {};
      const toNumber = (v) => (v === '' || v === null || v === undefined ? 0 : Number(v));
      const cleanedRentalDetails = {
        ...rd,
        price_per_day: toNumber(rd.price_per_day),
        price_per_week: toNumber(rd.price_per_week),
        price_per_month: toNumber(rd.price_per_month),
        security_deposit: toNumber(rd.security_deposit)
      };

      // Create product with uploaded image URLs
      const productData = {
        ...formData,
        media: { ...formData.media, images: uploadedUrls },
        attributes: { ...dynamicFieldsData },
        itemDetails: cleanedItemDetails,
        rentalDetails: cleanedRentalDetails
      };
      const result = await productService.addProduct(productData);

      if (result.success) {
        showToast('Product added successfully!', 'success');
        onProductAdded?.(result);
        setTimeout(() => handleClose(), 1200);
      } else {
        const msg = result.error || 'Failed to add product. Please try again.';
        console.error('Add product failed:', msg);
        showToast(msg, 'error');
      }
    } catch (error) {
      console.error('Error adding product:', error);
      if (error.message.includes('signature')) {
        showToast('Failed to get upload authorization. Please try again.', 'error');
      } else if (error.message.includes('Cloudinary')) {
        showToast('Failed to upload images. Please try again.', 'error');
      } else {
        showToast('An error occurred. Please try again.', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return <AddProductStep1 formData={formData} errors={errors} handleInputChange={handleInputChange} imageLimitMsg={imageLimitMsg} handleImageUpload={handleImageUpload} removeImage={removeImage} categories={categories} subCategories={subCategories} />;
      case 2:
        return <AddProductStep2 formData={formData} errors={errors} handleInputChange={handleInputChange} />;
      case 3:
        return <AddProductStep3 formData={formData} errors={errors} handleInputChange={handleInputChange} conditions={conditions} categoryFields={categoryFields} dynamicFieldsData={dynamicFieldsData} handleDynamicFieldChange={handleDynamicFieldChange} />;
      case 4:
        return <AddProductStep4 formData={formData} errors={errors} handleInputChange={handleInputChange} />;
      case 5:
        return <AddProductStep5 formData={formData} errors={errors} handleInputChange={handleInputChange} contactMethods={contactMethods} handleTagAdd={handleTagAdd} removeTag={removeTag} />; // Contact info & terms
      case 6:
        return <AddProductPreview formData={formData} categoryFields={categoryFields} dynamicFieldsData={dynamicFieldsData} />; // Final preview before submit
      default:
        return null;
    }
  };

  const totalSteps = 6; // unchanged number of steps, but order changed
  const handleBackdropClick = (e) => { if (e.target === e.currentTarget && isModal) handleClose(); };

  const content = (
    <>
      <Toast message={toast.message} type={toast.type} onClose={() => setToast({ message: '', type: toast.type })} />
      <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white z-10">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Add New Product</h2>
          <p className="text-sm text-gray-600">Step {currentStep} of {totalSteps}</p>
        </div>
        <button type="button" onClick={handleClose} className="text-gray-400 hover:text-gray-600 text-2xl hover:bg-gray-100 rounded-full w-8 h-8 flex items-center justify-center" aria-label="Close modal">×</button>
      </div>

      <div className="px-6 py-4 border-b">
        <div className="flex items-center">
          {Array.from({ length: totalSteps }, (_, i) => (
            <React.Fragment key={i}>
              <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-medium ${i + 1 <= currentStep ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-600'}`}>{i + 1}</div>
              {i < totalSteps - 1 && <div className={`flex-1 h-1 mx-2 ${i + 1 < currentStep ? 'bg-blue-600' : 'bg-gray-200'}`} />}
            </React.Fragment>
          ))}
        </div>
      </div>

      <div className="p-6" onKeyDown={(e)=> { if(e.key==='Enter' && currentStep!==6) { e.preventDefault(); e.stopPropagation(); } }}>
        {renderStepContent()}

        <div className="flex justify-between mt-8 pt-6 border-t">
          <button type="button" onClick={handlePrevious} disabled={currentStep === 1} className={`px-6 py-2 rounded-lg ${currentStep === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-gray-300 text-gray-700 hover:bg-gray-400'}`}>Previous</button>

          {currentStep < totalSteps ? (
            <button type="button" onClick={handleNext} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">Next</button>
          ) : (
            <button type="button" onClick={handleSubmit} disabled={loading} className={`px-6 py-2 rounded-lg ${loading ? 'bg-gray-400 cursor-not-allowed' : 'bg-green-600 hover:bg-green-700'} text-white`}>{loading ? 'Adding Product...' : 'Add Product'}</button>
          )}
        </div>
      </div>
    </>
  );

  if (isModal) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" onClick={handleBackdropClick}>
        <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>{content}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg">{content}</div>
      </div>
    </div>
  );
};

export default AddProduct;
