import React from 'react';
import { X, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterState, ConditionGrade, ProductCategory, ProductSize } from '../../types';
import { categories } from '../../data/products';

interface FilterSidebarProps {
  filters: FilterState;
  onFiltersChange: (filters: FilterState) => void;
  totalResults: number;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}

const sizes: ProductSize[] = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Free Size'];
const conditions: ConditionGrade[] = ['A', 'B', 'C'];
const conditionDescriptions = {
  A: 'Like new, no visible wear',
  B: 'Good condition, minor flaws',
  C: 'Fair, visible wear — priced accordingly',
};

const SectionHeader: React.FC<{ title: string; isOpen: boolean; onToggle: () => void }> = ({
  title, isOpen, onToggle
}) => (
  <button
    onClick={onToggle}
    className="flex items-center justify-between w-full py-3 text-sm font-semibold text-gray-800 dark:text-gray-200 hover:text-terracotta-600 transition-colors"
  >
    {title}
    <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
  </button>
);

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters, onFiltersChange, totalResults, isMobileOpen, onMobileClose
}) => {
  const [openSections, setOpenSections] = React.useState({
    category: true,
    condition: true,
    size: true,
    price: true,
  });

  const toggleSection = (key: keyof typeof openSections) => {
    setOpenSections(s => ({ ...s, [key]: !s[key] }));
  };

  const setCategory = (cat: ProductCategory | 'All') => {
    onFiltersChange({ ...filters, category: cat });
  };

  const toggleCondition = (grade: ConditionGrade) => {
    const next = filters.conditions.includes(grade)
      ? filters.conditions.filter(c => c !== grade)
      : [...filters.conditions, grade];
    onFiltersChange({ ...filters, conditions: next });
  };

  const toggleSize = (size: ProductSize) => {
    const next = filters.sizes.includes(size)
      ? filters.sizes.filter(s => s !== size)
      : [...filters.sizes, size];
    onFiltersChange({ ...filters, sizes: next });
  };

  const handlePriceChange = (idx: 0 | 1, value: number) => {
    const next: [number, number] = [...filters.priceRange] as [number, number];
    next[idx] = value;
    onFiltersChange({ ...filters, priceRange: next });
  };

  const clearAll = () => {
    onFiltersChange({
      category: 'All',
      sizes: [],
      conditions: [],
      priceRange: [0, 2000],
      searchQuery: filters.searchQuery,
      sortBy: 'newest',
    });
  };

  const hasActiveFilters =
    filters.category !== 'All' ||
    filters.sizes.length > 0 ||
    filters.conditions.length > 0 ||
    filters.priceRange[0] > 0 ||
    filters.priceRange[1] < 2000;

  const content = (
    <div className="h-full flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-ukay-border dark:border-ukay-borderDk">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-terracotta-500" />
          <span className="font-semibold text-gray-900 dark:text-white">Filters</span>
          <span className="text-xs text-gray-400">({totalResults} items)</span>
        </div>
        <div className="flex items-center gap-2">
          {hasActiveFilters && (
            <button
              onClick={clearAll}
              className="text-xs text-terracotta-600 hover:text-terracotta-700 font-medium underline underline-offset-2"
              id="clear-filters-btn"
            >
              Clear all
            </button>
          )}
          <button
            onClick={onMobileClose}
            className="lg:hidden btn-ghost p-1.5"
            aria-label="Close filters"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-1 py-2">
        {/* Category */}
        <div className="border-b border-ukay-border dark:border-ukay-borderDk">
          <SectionHeader title="Category" isOpen={openSections.category} onToggle={() => toggleSection('category')} />
          <AnimatePresence initial={false}>
            {openSections.category && (
              <motion.div
                initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }}
                className="overflow-hidden"
              >
                <div className="pb-3 space-y-1">
                  {(categories as readonly string[]).map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCategory(cat as ProductCategory | 'All')}
                      className={`w-full text-left px-3 py-2 rounded-xl text-sm transition-colors ${
                        filters.category === cat
                          ? 'bg-terracotta-50 text-terracotta-700 font-semibold dark:bg-terracotta-900/30'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                      id={`filter-cat-${cat}`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Condition */}
        <div className="border-b border-ukay-border dark:border-ukay-borderDk">
          <SectionHeader title="Condition" isOpen={openSections.condition} onToggle={() => toggleSection('condition')} />
          <AnimatePresence initial={false}>
            {openSections.condition && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="pb-3 space-y-2">
                  {conditions.map((grade) => (
                    <button
                      key={grade}
                      onClick={() => toggleCondition(grade)}
                      id={`filter-condition-${grade}`}
                      className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-xl text-sm transition-colors ${
                        filters.conditions.includes(grade)
                          ? 'bg-terracotta-50 dark:bg-terracotta-900/30'
                          : 'hover:bg-gray-50 dark:hover:bg-gray-800'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded flex-shrink-0 mt-0.5 border-2 flex items-center justify-center transition-colors ${
                        filters.conditions.includes(grade)
                          ? 'bg-terracotta-500 border-terracotta-500'
                          : 'border-gray-300 dark:border-gray-600'
                      }`}>
                        {filters.conditions.includes(grade) && (
                          <span className="text-white text-[10px] font-bold">✓</span>
                        )}
                      </div>
                      <div className="text-left">
                        <p className={`font-semibold text-xs ${filters.conditions.includes(grade) ? 'text-terracotta-700' : 'text-gray-700 dark:text-gray-300'}`}>
                          Grade {grade}
                        </p>
                        <p className="text-gray-400 text-[11px]">{conditionDescriptions[grade]}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Size */}
        <div className="border-b border-ukay-border dark:border-ukay-borderDk">
          <SectionHeader title="Size" isOpen={openSections.size} onToggle={() => toggleSection('size')} />
          <AnimatePresence initial={false}>
            {openSections.size && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="pb-3 flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => toggleSize(size)}
                      id={`filter-size-${size}`}
                      className={`px-3 py-1.5 rounded-xl text-xs font-semibold border-2 transition-all ${
                        filters.sizes.includes(size)
                          ? 'bg-terracotta-500 border-terracotta-500 text-white'
                          : 'border-ukay-border dark:border-ukay-borderDk text-gray-600 dark:text-gray-400 hover:border-terracotta-300'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Price Range */}
        <div>
          <SectionHeader title="Price Range" isOpen={openSections.price} onToggle={() => toggleSection('price')} />
          <AnimatePresence initial={false}>
            {openSections.price && (
              <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                <div className="pb-4 space-y-4">
                  <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                    <span className="font-medium">₱{filters.priceRange[0].toLocaleString()}</span>
                    <span className="font-medium">₱{filters.priceRange[1].toLocaleString()}</span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Min Price</label>
                      <input
                        type="range"
                        min={0}
                        max={2000}
                        step={50}
                        value={filters.priceRange[0]}
                        onChange={(e) => handlePriceChange(0, Number(e.target.value))}
                        className="w-full accent-terracotta-500"
                        id="filter-price-min"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-gray-400 mb-1 block">Max Price</label>
                      <input
                        type="range"
                        min={0}
                        max={2000}
                        step={50}
                        value={filters.priceRange[1]}
                        onChange={(e) => handlePriceChange(1, Number(e.target.value))}
                        className="w-full accent-terracotta-500"
                        id="filter-price-max"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop */}
      <aside className="hidden lg:block w-64 flex-shrink-0 sticky top-24 max-h-[calc(100vh-6rem)] overflow-y-auto">
        {content}
      </aside>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onMobileClose}
              className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 350 }}
              className="fixed inset-y-0 left-0 z-[70] w-80 bg-ukay-bg dark:bg-ukay-bgDark p-6 shadow-2xl lg:hidden overflow-y-auto"
            >
              {content}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
