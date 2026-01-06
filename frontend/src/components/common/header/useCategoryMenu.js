import { useMemo, useState, useCallback } from 'react';

export const useCategoryMenu = (categories) => {
  const fallbackCategoryId = categories[0]?.id ?? null;
  const [isDesktopMenuOpen, setIsDesktopMenuOpen] = useState(false);
  const [activeCategoryId, setActiveCategoryId] = useState(fallbackCategoryId);
  const [showMobilePopup, setShowMobilePopup] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const activeCategory = useMemo(() => {
    return categories.find((category) => category.id === activeCategoryId) ?? categories[0] ?? null;
  }, [activeCategoryId, categories]);

  const openDesktopMenu = useCallback(
    (categoryId) => {
      setActiveCategoryId(categoryId ?? fallbackCategoryId);
      setIsDesktopMenuOpen(true);
    },
    [fallbackCategoryId]
  );

  const closeDesktopMenu = useCallback(() => {
    setIsDesktopMenuOpen(false);
  }, []);

  const handleMobileFabClick = useCallback(() => {
    setShowMobilePopup(true);
    setSelectedCategory(null);
  }, []);

  const handleMobileSheetClose = useCallback(() => {
    setShowMobilePopup(false);
    setSelectedCategory(null);
  }, []);

  const handleMobileCategorySelect = useCallback((category) => {
    setSelectedCategory(category);
  }, []);

  return {
    state: {
      isDesktopMenuOpen,
      activeCategoryId,
      activeCategory,
      showMobilePopup,
      selectedCategory
    },
    actions: {
      openDesktopMenu,
      closeDesktopMenu,
      setActiveCategoryId,
      handleMobileFabClick,
      handleMobileSheetClose,
      handleMobileCategorySelect
    }
  };
};

