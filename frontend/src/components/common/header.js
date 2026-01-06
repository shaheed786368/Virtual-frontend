import React, { useMemo, useRef, useState } from 'react';
import categoryMenuConfig from '../../config/categoryMenu';
import { useCategoryMenu } from './header/useCategoryMenu';
import { DesktopCategoryNav } from './header/DesktopCategoryNav';
import { DesktopMegaMenu } from './header/DesktopMegaMenu';
import { MobileCategoryFab, MobileCategorySheet } from './header/MobileCategorySheet';

const deepFreezeCategories = (categories) =>
  categories.map((category) => ({
    ...category,
    subcategories: category.subcategories.map((subcategory) => ({
      ...subcategory,
      items: [...subcategory.items]
    }))
  }));

const Header = () => {
  const categories = useMemo(() => deepFreezeCategories(categoryMenuConfig), []);
  const {
    state: { isDesktopMenuOpen, activeCategoryId, activeCategory, showMobilePopup, selectedCategory },
    actions: {
      openDesktopMenu,
      closeDesktopMenu,
      setActiveCategoryId,
      handleMobileFabClick,
      handleMobileSheetClose,
      handleMobileCategorySelect
    }
  } = useCategoryMenu(categories);
  const navContainerRef = useRef(null);
  const [megaMenuStyle, setMegaMenuStyle] = useState({ left: 0 });
  const [isAllCategoriesView, setIsAllCategoriesView] = useState(false);

  const constrainLeft = (left, containerWidth) => {
    const menuWidth = containerWidth * 0.5;
    if (left < 0) return 0;
    if (left + menuWidth > containerWidth) return containerWidth - menuWidth;
    return left;
  };

  const handleAllCategoriesEnter = (event) => {
    setIsAllCategoriesView(true);
    const containerRect = navContainerRef.current?.getBoundingClientRect();
    const triggerRect = event.currentTarget.getBoundingClientRect();
    if (containerRect) {
      const leftOffset = triggerRect.left - containerRect.left;
      const clampedLeft = constrainLeft(leftOffset, containerRect.width);
      setMegaMenuStyle({ left: clampedLeft });
    } else {
      setMegaMenuStyle({ left: 0 });
    }
    openDesktopMenu();
  };

  const handleCategoryEnter = (categoryId, event) => {
    setIsAllCategoriesView(false);
    const containerRect = navContainerRef.current?.getBoundingClientRect();
    const triggerRect = event.currentTarget.getBoundingClientRect();
    if (containerRect && triggerRect) {
      const leftOffset = triggerRect.left - containerRect.left;
      const clampedLeft = constrainLeft(leftOffset, containerRect.width);
      setMegaMenuStyle({ left: clampedLeft });
    }
    openDesktopMenu(categoryId);
  };

  const handleCloseDesktopMenu = () => {
    setIsAllCategoriesView(false);
    closeDesktopMenu();
  };

  return (
    <>
      <div className="hidden md:block bg-white border-b border-gray-200 shadow-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6">
          <div className="relative" onMouseLeave={handleCloseDesktopMenu} ref={navContainerRef}>
            <DesktopCategoryNav
              categories={categories}
              activeCategoryId={activeCategoryId}
              isDesktopMenuOpen={isDesktopMenuOpen}
              onAllCategoriesEnter={handleAllCategoriesEnter}
              onCategoryEnter={handleCategoryEnter}
            />
            {isDesktopMenuOpen && activeCategory && (
              <DesktopMegaMenu
                categories={categories}
                activeCategory={activeCategory}
                activeCategoryId={activeCategoryId}
                isAllCategoriesView={isAllCategoriesView}
                onCategoryHover={setActiveCategoryId}
                onClose={handleCloseDesktopMenu}
                style={megaMenuStyle}
              />
            )}
          </div>
        </div>
      </div>

      <MobileCategoryFab onClick={handleMobileFabClick} />
      <MobileCategorySheet
        categories={categories}
        open={showMobilePopup}
        selectedCategory={selectedCategory}
        onClose={handleMobileSheetClose}
        onCategorySelect={(category) => {
          if (!category) {
            handleMobileCategorySelect(null);
            return;
          }
          handleMobileCategorySelect(category);
        }}
      />
    </>
  );
};

export default Header;
