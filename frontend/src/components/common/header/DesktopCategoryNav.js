import React from 'react';
import { Link } from 'react-router-dom';
import { DefaultCategoryIcon, getCategoryIcon } from './icons';

const desktopNavLinkClasses =
  'text-gray-600 font-medium py-2 no-underline hover:text-blue-500 transition-colors duration-200 relative group';

export const DesktopCategoryNav = ({
  categories,
  activeCategoryId,
  isDesktopMenuOpen,
  onAllCategoriesEnter,
  onCategoryEnter
}) => {
  return (
    <div className="flex items-center justify-between py-4">
      <nav className="flex items-center gap-4 overflow-x-auto scrollbar-hide" aria-label="Category menu">
        <button
          type="button"
          onMouseEnter={(event) => onAllCategoriesEnter(event)}
          className={`flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 transition-all duration-200 hover:border-blue-200 hover:text-blue-600 ${
            isDesktopMenuOpen && activeCategoryId === (categories[0]?.id ?? null)
              ? 'border-blue-200 bg-blue-50 text-blue-600'
              : ''
          }`}
        >
          <DefaultCategoryIcon className="h-5 w-5" />
          <span>All Categories</span>
        </button>

        {categories.map((category) => {
          const Icon = getCategoryIcon(category.icon);
          return (
            <button
              key={category.id}
              type="button"
              onMouseEnter={(event) => onCategoryEnter(category.id, event)}
              className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium transition-all duration-200 whitespace-nowrap ${
                isDesktopMenuOpen && activeCategoryId === category.id
                  ? 'bg-blue-50 text-blue-600 shadow-sm'
                  : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{category.name}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

