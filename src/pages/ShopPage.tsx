import React from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, ArrowUpDown, Grid3X3, LayoutList } from 'lucide-react';
import { motion } from 'framer-motion';
import { ProductCard } from '../components/ui/ProductCard';
import { FilterSidebar } from '../components/ui/FilterSidebar';
import { FilterState, ProductCategory, ProductSize, ConditionGrade } from '../types';
import { products, categories } from '../data/products';

const defaultFilters: FilterState = {
  category: 'All',
  sizes: [],
  conditions: [],
  priceRange: [0, 2000],
  searchQuery: '',
  sortBy: 'newest',
};

const sortOptions = [
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popular', label: 'Most Popular' },
] as const;

export const ShopPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [filters, setFilters] = React.useState<FilterState>({
    ...defaultFilters,
    category: (searchParams.get('category') as ProductCategory) || 'All',
    searchQuery: searchParams.get('search') || '',
  });
  const [mobileFiltersOpen, setMobileFiltersOpen] = React.useState(false);
  const [gridCols, setGridCols] = React.useState<3 | 4>(4);

  // Sync URL params to filter state
  React.useEffect(() => {
    const cat = searchParams.get('category') as ProductCategory | null;
    const search = searchParams.get('search');
    setFilters(f => ({
      ...f,
      category: cat || 'All',
      searchQuery: search || '',
    }));
  }, [searchParams]);

  const filtered = React.useMemo(() => {
    let result = [...products];

    if (filters.category !== 'All') {
      result = result.filter(p => p.category === filters.category);
    }
    if (filters.conditions.length > 0) {
      result = result.filter(p => filters.conditions.includes(p.condition));
    }
    if (filters.sizes.length > 0) {
      result = result.filter(p => filters.sizes.some(s => p.sizes.includes(s)));
    }
    result = result.filter(
      p => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      result = result.filter(
        p =>
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.tags.some(t => t.includes(q)) ||
          p.category.toLowerCase().includes(q)
      );
    }

    switch (filters.sortBy) {
      case 'price-asc':  result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'popular':    result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0)); break;
      case 'newest':     result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
    }

    return result;
  }, [filters]);

  return (
    <main className="min-h-screen pt-20">
      {/* Page Header */}
      <div className="bg-gradient-to-r from-terracotta-50 to-cream-50 dark:from-gray-900 dark:to-gray-800 border-b border-ukay-border dark:border-ukay-borderDk py-10 px-4">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-display text-4xl font-bold text-gray-900 dark:text-white mb-1">
            {filters.category === 'All' ? 'All Items' : filters.category}
          </h1>
          <p className="text-gray-500">
            {filtered.length} {filtered.length === 1 ? 'item' : 'items'} found
            {filters.searchQuery && ` for "${filters.searchQuery}"`}
          </p>

          {/* Category chips */}
          <div className="flex flex-wrap gap-2 mt-4">
            {(categories as readonly string[]).map(cat => (
              <button
                key={cat}
                onClick={() => setFilters(f => ({ ...f, category: cat as ProductCategory | 'All' }))}
                id={`cat-chip-${cat}`}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  filters.category === cat
                    ? 'bg-terracotta-500 text-white shadow-md'
                    : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-terracotta-50 border border-ukay-border dark:border-ukay-borderDk'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {/* Sidebar */}
          <FilterSidebar
            filters={filters}
            onFiltersChange={setFilters}
            totalResults={filtered.length}
            isMobileOpen={mobileFiltersOpen}
            onMobileClose={() => setMobileFiltersOpen(false)}
          />

          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Toolbar */}
            <div className="flex items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                {/* Mobile filter trigger */}
                <button
                  onClick={() => setMobileFiltersOpen(true)}
                  id="mobile-filter-btn"
                  className="lg:hidden btn-secondary px-4 py-2.5 text-sm"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Filters
                </button>

                {/* Search bar */}
                <div className="relative hidden sm:block">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    id="shop-search-input"
                    type="text"
                    value={filters.searchQuery}
                    onChange={(e) => setFilters(f => ({ ...f, searchQuery: e.target.value }))}
                    placeholder="Search items..."
                    className="pl-9 pr-4 py-2.5 rounded-xl border border-ukay-border dark:border-ukay-borderDk bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-terracotta-300 w-48 md:w-64"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3">
                {/* Grid toggle */}
                <div className="hidden md:flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-xl p-1">
                  <button
                    onClick={() => setGridCols(4)}
                    className={`p-1.5 rounded-lg transition-colors ${gridCols === 4 ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    aria-label="4 column grid"
                    id="grid-4-btn"
                  >
                    <Grid3X3 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setGridCols(3)}
                    className={`p-1.5 rounded-lg transition-colors ${gridCols === 3 ? 'bg-white dark:bg-gray-700 shadow-sm' : 'text-gray-400 hover:text-gray-600'}`}
                    aria-label="3 column grid"
                    id="grid-3-btn"
                  >
                    <LayoutList className="w-4 h-4" />
                  </button>
                </div>

                {/* Sort */}
                <div className="relative">
                  <ArrowUpDown className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                  <select
                    id="sort-select"
                    value={filters.sortBy}
                    onChange={(e) => setFilters(f => ({ ...f, sortBy: e.target.value as FilterState['sortBy'] }))}
                    className="pl-9 pr-4 py-2.5 rounded-xl border border-ukay-border dark:border-ukay-borderDk bg-white dark:bg-gray-800 text-sm text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-terracotta-300 appearance-none cursor-pointer"
                  >
                    {sortOptions.map(o => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            {filtered.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-24"
              >
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="font-display text-xl font-semibold text-gray-800 dark:text-gray-200 mb-2">
                  Walang results
                </h3>
                <p className="text-gray-400 mb-6">
                  Try adjusting your filters or searching for something else.
                </p>
                <button
                  onClick={() => setFilters(defaultFilters)}
                  className="btn-primary"
                >
                  Clear Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${filters.category}-${filters.sortBy}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`grid grid-cols-2 gap-4 ${
                  gridCols === 4 ? 'sm:grid-cols-3 lg:grid-cols-4' : 'sm:grid-cols-2 lg:grid-cols-3'
                } md:gap-6`}
              >
                {filtered.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
};
