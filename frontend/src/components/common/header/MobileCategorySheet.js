import React from 'react';
import { Link } from 'react-router-dom';
import { getCategoryIcon } from './icons';

export const MobileCategoryFab = ({ onClick }) => (
  <div className="md:hidden fixed bottom-24 right-4 sm:bottom-28 sm:right-6 z-[999999]">
    <button
      onClick={onClick}
      className="bg-blue-500 hover:bg-blue-600 text-white rounded-full px-6 py-3 sm:px-7 sm:py-3.5 flex items-center justify-center shadow-lg transition-all duration-300 hover:shadow-xl text-sm sm:text-base font-semibold tracking-wide"
      aria-label="Browse categories"
    >
      Category
    </button>
  </div>
);

export const MobileCategorySheet = ({
  categories,
  open,
  selectedCategory,
  onClose,
  onCategorySelect
}) => {
  if (!open) {
    return null;
  }

  return (
    <>
      <div className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden" onClick={onClose} />

      <div className="fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl z-[999999] md:hidden animate-in slide-in-from-bottom duration-300">
        <div className="h-96 flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 className="text-lg font-bold text-gray-900">
              {selectedCategory ? selectedCategory.name : 'Browse Categories'}
            </h2>
            <div className="flex items-center space-x-2">
              {selectedCategory && (
                <button
                  onClick={() => onCategorySelect(null)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                  aria-label="Go back to categories"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
              )}
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
                aria-label="Close categories"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {selectedCategory && (
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {selectedCategory.subcategories.map((subcategory) => (
                  <div key={subcategory.id} className="space-y-2">
                    <Link
                      to={`/products?category=${selectedCategory.id}&subcategory=${subcategory.id}`}
                      className="block font-semibold text-gray-800 hover:text-blue-500 transition-colors duration-200 text-base"
                      onClick={onClose}
                    >
                      {subcategory.name}
                    </Link>
                    <div className="ml-4 flex flex-wrap gap-2">
                      {subcategory.items.map((item) => (
                        <Link
                          key={item}
                          to={`/products?category=${selectedCategory.id}&subcategory=${subcategory.id}&item=${item
                            .toLowerCase()
                            .replace(/\s+/g, '-')}`}
                          className="rounded-full bg-gray-100 px-3 py-1 text-sm text-gray-600 hover:bg-blue-50 hover:text-blue-600 transition-colors duration-200"
                          onClick={onClose}
                        >
                          {item}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="p-4 border-t border-gray-200 bg-white">
            <div className="grid grid-cols-3 gap-3">
              {categories.map((category) => {
                const Icon = getCategoryIcon(category.icon);
                const isSelected = selectedCategory && selectedCategory.id === category.id;

                return (
                  <button
                    key={category.id}
                    onClick={() => onCategorySelect(category)}
                    className={`flex flex-col items-center p-3 rounded-2xl transition-all duration-200 ${
                      isSelected ? 'bg-blue-500 text-white shadow-lg' : 'bg-gray-50 hover:bg-blue-50 text-gray-900'
                    }`}
                    aria-pressed={isSelected}
                  >
                    <Icon
                      className={`text-xl mb-1 transition-transform duration-200 ${
                        isSelected ? 'scale-110 text-white' : 'text-blue-500'
                      }`}
                    />
                    <span className="font-medium text-xs text-center leading-tight">{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

