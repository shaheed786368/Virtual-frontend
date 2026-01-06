import React from 'react';
import { Link } from 'react-router-dom';
import { getCategoryIcon } from './icons';

export const DesktopMegaMenu = ({
  categories,
  activeCategory,
  activeCategoryId,
  isAllCategoriesView,
  onCategoryHover,
  onClose,
  style
}) => {
  if (!activeCategory) {
    return null;
  }

  return (
    <div
      className="absolute top-full border border-gray-100 bg-white shadow-2xl rounded-none max-h-[420px] overflow-hidden"
      style={{ width: '50%', ...style }}
    >
      <div className="flex max-h-[420px] overflow-y-auto">
        {isAllCategoriesView && (
          <aside className="w-60 bg-gradient-to-b from-gray-50 to-white border-r border-gray-100 py-6">
            <p className="px-6 text-xs font-semibold uppercase tracking-wide text-gray-400">Browse Categories</p>
            <div className="mt-4 space-y-1">
              {categories.map((category) => {
                const Icon = getCategoryIcon(category.icon);
                const isActive = activeCategoryId === category.id;

                return (
                  <button
                    key={category.id}
                    type="button"
                    onMouseEnter={() => onCategoryHover(category.id)}
                    className={`flex w-full items-center gap-3 rounded-r-full px-6 py-3 text-left text-sm font-medium transition-all duration-200 ${
                      isActive ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                    }`}
                  >
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-full border text-base ${
                        isActive ? 'border-blue-200 bg-blue-50 text-blue-600' : 'border-gray-200 bg-white text-gray-500'
                      }`}
                    >
                      <Icon />
                    </span>
                    <span>{category.name}</span>
                  </button>
                );
              })}
            </div>
          </aside>
        )}
        <section className={`${isAllCategoriesView ? 'flex-1' : 'w-full'} px-8 py-6`}>
          <div className="mb-6 flex items-center justify-between gap-6">
            <header>
              <h3 className="text-xl font-semibold text-gray-900">{activeCategory.name}</h3>
              <p className="text-sm text-gray-500">
                Explore {activeCategory.subcategories.length} curated collections
              </p>
            </header>
            <Link
              to={`/products?category=${activeCategory.id}`}
              className="rounded-full border border-gray-200 px-4 py-1.5 text-sm font-medium text-gray-600 transition-colors duration-200 hover:border-blue-200 hover:text-blue-600"
              onClick={onClose}
            >
              View all
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-6">
            {activeCategory.subcategories.map((subcategory) => (
              <article
                key={subcategory.id}
                className="rounded-xl border border-gray-100 bg-gray-50/80 p-5 transition-all duration-200 hover:border-blue-100 hover:bg-white hover:shadow-sm"
              >
                <Link
                  to={`/products?category=${activeCategory.id}&subcategory=${subcategory.id}`}
                  className="block text-base font-semibold text-gray-800 no-underline hover:text-blue-600"
                  onClick={onClose}
                >
                  {subcategory.name}
                </Link>
                <div className="mt-3 flex flex-wrap gap-2">
                  {subcategory.items.map((item) => {
                    const itemSlug = item.toLowerCase().replace(/\s+/g, '-');
                    return (
                      <Link
                        key={item}
                        to={`/products?category=${activeCategory.id}&subcategory=${subcategory.id}&item=${itemSlug}`}
                        className="rounded-full bg-white px-3 py-1 text-xs font-medium text-gray-600 shadow-sm transition-colors duration-200 hover:bg-blue-50 hover:text-blue-600 no-underline"
                        onClick={onClose}
                      >
                        {item}
                      </Link>
                    );
                  })}
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

