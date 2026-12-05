import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle, Scale } from 'lucide-react';
import { DEPARTMENTS, type DepartmentSlug, PRODUCTS, getDepartmentBySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { StoreImage } from '../components/StoreImage';

interface DepartmentPageProps {
  slug: DepartmentSlug;
}

export function DepartmentPage({ slug }: DepartmentPageProps) {
  const dept = getDepartmentBySlug(slug) ?? DEPARTMENTS[0];
  const { askAdvisor } = useStore();
  const [selectedSub, setSelectedSub] = useState<string>('all');

  const departmentProducts = useMemo(
    () => PRODUCTS.filter((p) => p.department === dept.slug),
    [dept.slug]
  );

  const subCategories = useMemo(
    () => Array.from(new Set(departmentProducts.map((p) => p.subCategory))),
    [departmentProducts]
  );

  const visibleProducts = useMemo(() => {
    if (selectedSub === 'all') return departmentProducts;
    return departmentProducts.filter((p) => p.subCategory === selectedSub);
  }, [departmentProducts, selectedSub]);

  const otherDepartments = DEPARTMENTS.filter((d) => d.slug !== dept.slug);

  return (
    <div className="space-y-12">
      {/* Department Hero Banner */}
      <section
        className="border-b border-[#EFE0E5]"
        style={{ backgroundColor: dept.surfaceTint }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-7 flex flex-col justify-center space-y-5">
              <div className="flex items-center gap-2 text-xs sm:text-sm text-[#664D59]">
                <Link to="/" className="hover:text-[#C81E68]">
                  Home
                </Link>
                <span aria-hidden="true">/</span>
                <Link to="/shop" className="hover:text-[#C81E68]">
                  Departments
                </Link>
                <span aria-hidden="true">/</span>
                <span className="font-semibold" style={{ color: dept.accentHex }}>
                  {dept.name}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#23141C] leading-tight">
                {dept.name}
              </h1>

              <p className="text-base sm:text-lg font-medium" style={{ color: dept.accentHex }}>
                {dept.tagline}
              </p>

              <p className="text-sm sm:text-base text-[#4F3743] leading-relaxed max-w-2xl">
                {dept.description}
              </p>

              <p className="text-xs sm:text-sm text-[#664D59]">
                {dept.highlights.join(' · ')}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => askAdvisor(dept.advisorPrompt)}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-white text-sm font-semibold transition-opacity hover:opacity-90 whitespace-nowrap"
                  style={{ backgroundColor: dept.accentHex }}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask Advisor About {dept.shortName}</span>
                </button>
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#E5CED7] text-[#4A153B] hover:border-[#C81E68] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>Compare Picks</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] lg:h-full border border-black/5 shadow-sm">
                <StoreImage
                  src={dept.heroPhoto}
                  alt={dept.heroAlt}
                  fallbackTitle={dept.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Subcategory Filter & Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSub('all')}
              className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedSub === 'all'
                  ? 'bg-[#4A153B] text-white'
                  : 'bg-[#FDF4F6] text-[#4A153B] hover:bg-[#F9E3EC]'
              }`}
            >
              All {dept.shortName} ({departmentProducts.length})
            </button>
            {subCategories.map((sub) => (
              <button
                key={sub}
                type="button"
                onClick={() => setSelectedSub(sub)}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                  selectedSub === sub
                    ? 'bg-[#4A153B] text-white'
                    : 'bg-[#FDF4F6] text-[#4A153B] hover:bg-[#F9E3EC]'
                }`}
              >
                {sub}
              </button>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-[#664D59] tabular-nums">
            {visibleProducts.length} {visibleProducts.length === 1 ? 'item' : 'items'} in stock
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Explore Other Departments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-[#EFE0E5]">
        <h2 className="font-display text-2xl font-bold text-[#23141C] mb-5">
          Continue Exploring Nonnies Collection
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {otherDepartments.map((other) => (
            <Link
              key={other.slug}
              to={other.route}
              onClick={() => setSelectedSub('all')}
              className="p-4 rounded-xl border border-[#EFE0E5] bg-white hover:border-[#C81E68] transition-colors flex flex-col justify-between gap-2"
            >
              <div>
                <p className="font-display text-base font-bold text-[#23141C]">
                  {other.shortName}
                </p>
                <p className="text-xs text-[#664D59] mt-1 line-clamp-2">{other.tagline}</p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#C81E68]">
                Visit Shelf <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
