import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Scale, Search, X } from 'lucide-react';
import { DEPARTMENTS, type DepartmentSlug, PRODUCTS } from '../data/catalog';
import { filterProducts } from '../utils/catalogLogic';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';

export function CatalogPage() {
  const [selectedDept, setSelectedDept] = useState<DepartmentSlug | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [availability, setAvailability] = useState<'all' | 'Popular Pick' | 'New Shelf Arrival' | 'In Stock'>('all');
  const { compareIds, askAdvisor } = useStore();

  const filtered = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        department: selectedDept,
        search: searchQuery,
        availability,
      }),
    [selectedDept, searchQuery, availability]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#EFE0E5]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#C81E68]">Full Store Inventory</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
            Shop All Nonnies Collection Essentials
          </h1>
          <p className="text-sm sm:text-base text-[#5A424E]">
            Browse every skincare cleanser, braiding attachment, relaxer, perfume, matte lipstick,
            and daily care staple stocked at No 4 Chime Avenue, New Haven, Enugu.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {compareIds.length > 0 && (
            <Link
              to="/compare"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#4A153B] text-white text-sm font-semibold hover:bg-[#341028] transition-colors whitespace-nowrap"
            >
              <Scale className="w-4 h-4" aria-hidden="true" />
              <span>Compare Selected ({compareIds.length}/3)</span>
            </Link>
          )}
          <button
            type="button"
            onClick={() =>
              askAdvisor('I am browsing the full catalog — help me pick the best skincare, hair, and perfume essentials for everyday use!')
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-[#E5CED7] bg-white text-[#4A153B] hover:border-[#C81E68] hover:text-[#C81E68] text-sm font-semibold transition-colors whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
            <span>Need Help Choosing?</span>
          </button>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="space-y-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <label htmlFor="catalog-search" className="sr-only">
              Search products, brands, or beauty needs
            </label>
            <Search
              className="w-4 h-4 text-[#8C6A7B] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              id="catalog-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Sebamed, Darling 82&quot;, Mega Growth, 24K White, Molped, matte lipstick..."
              className="w-full pl-10 pr-10 py-3 rounded-xl bg-white border border-[#E5CED7] text-sm text-[#23141C] placeholder:text-[#967787] focus:border-[#C81E68] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search text"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#664D59] hover:text-[#C81E68]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="sm:w-56">
            <label htmlFor="availability-filter" className="sr-only">
              Filter by shelf highlight
            </label>
            <select
              id="availability-filter"
              value={availability}
              onChange={(e) =>
                setAvailability(e.target.value as typeof availability)
              }
              className="w-full px-3.5 py-3 rounded-xl bg-white border border-[#E5CED7] text-sm text-[#23141C] focus:border-[#C81E68] focus:outline-none"
            >
              <option value="all">All Shelf Highlights</option>
              <option value="Popular Pick">Popular Picks</option>
              <option value="New Shelf Arrival">New Shelf Arrivals</option>
              <option value="In Stock">Classic In-Stock</option>
            </select>
          </div>
        </div>

        {/* Interactive Department Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter products by department"
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#FDF4F6] rounded-xl border border-[#EFE0E5]"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDept === 'all'}
            onClick={() => setSelectedDept('all')}
            className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
              selectedDept === 'all'
                ? 'bg-[#C81E68] text-white shadow-xs'
                : 'text-[#4A153B] hover:bg-white'
            }`}
          >
            All ({PRODUCTS.length})
          </button>
          {DEPARTMENTS.map((dept) => {
            const count = PRODUCTS.filter((p) => p.department === dept.slug).length;
            const active = selectedDept === dept.slug;
            return (
              <button
                key={dept.slug}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDept(dept.slug)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  active
                    ? 'bg-[#C81E68] text-white shadow-xs'
                    : 'text-[#4A153B] hover:bg-white'
                }`}
              >
                {dept.shortName} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-xs sm:text-sm text-[#664D59]">
        <p className="tabular-nums">
          Showing <span className="font-semibold text-[#23141C]">{filtered.length}</span> of{' '}
          {PRODUCTS.length} stocked products
        </p>
        {(selectedDept !== 'all' || searchQuery || availability !== 'all') && (
          <button
            type="button"
            onClick={() => {
              setSelectedDept('all');
              setSearchQuery('');
              setAvailability('all');
            }}
            className="text-[#C81E68] font-semibold hover:underline"
          >
            Reset Filters
          </button>
        )}
      </div>

      {/* Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-[#FDF4F6] border border-[#EFE0E5] p-12 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#23141C]">
            No matching products found on this shelf
          </h2>
          <p className="text-sm text-[#5A424E] max-w-md mx-auto">
            Try clearing your search keyword or ask Nonnie’s Beauty Advisor to recommend an in-stock
            alternative!
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => {
                setSelectedDept('all');
                setSearchQuery('');
                setAvailability('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#C81E68] text-white text-sm font-semibold hover:bg-[#A01451]"
            >
              Show All Products
            </button>
            <button
              type="button"
              onClick={() =>
                askAdvisor(`I searched for "${searchQuery}" at Nonnies Collection. Do you have something similar in stock?`)
              }
              className="px-5 py-2.5 rounded-xl bg-white border border-[#E5CED7] text-[#4A153B] text-sm font-semibold hover:border-[#C81E68]"
            >
              Ask Beauty Advisor
            </button>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
