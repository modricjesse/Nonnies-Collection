import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MapPin, MessageCircle, Scale, ShoppingBag } from 'lucide-react';
import { getDepartmentBySlug, getProductById, PRODUCTS, STORE_INFO } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { StoreImage } from '../components/StoreImage';
import { ProductCard } from '../components/ProductCard';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const product = id ? getProductById(id) : undefined;
  const { addToBag, toggleCompare, compareIds, askAdvisor, setBagDrawerOpen } = useStore();
  const [selectedVariant, setSelectedVariant] = useState<string>('');

  useEffect(() => {
    if (product) {
      setSelectedVariant(product.variants[0] ?? '');
    }
  }, [product]);

  if (!product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center space-y-4">
        <h1 className="font-display text-3xl font-bold text-[#23141C]">Product Not Found</h1>
        <p className="text-sm text-[#664D59]">
          This shelf item may have moved. Browse our full Nonnies Collection catalog to find it.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C81E68] text-white text-sm font-semibold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to All Products</span>
        </Link>
      </div>
    );
  }

  const department = getDepartmentBySlug(product.department);
  const isCompared = compareIds.includes(product.id);
  const related = PRODUCTS.filter(
    (p) => p.department === product.department && p.id !== product.id
  ).slice(0, 3);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#664D59]">
        <Link to="/" className="hover:text-[#C81E68]">Home</Link>
        <span aria-hidden="true">/</span>
        {department && (
          <>
            <Link to={department.route} className="hover:text-[#C81E68]">
              {department.name}
            </Link>
            <span aria-hidden="true">/</span>
          </>
        )}
        <span className="font-semibold text-[#23141C]">{product.name}</span>
      </nav>

      {/* Main Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left: Sticky Shelf Photo Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 space-y-3">
          <div className="rounded-3xl overflow-hidden aspect-[4/3] bg-[#FDF4F6] border border-[#EFE0E5]">
            <StoreImage
              src={product.image}
              alt={product.imageAlt}
              fallbackTitle={product.name}
              className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'}`}
            />
          </div>
          <p className="text-xs text-[#664D59]">
            Photographed directly on our shelves · {product.shelfLocation} · {STORE_INFO.shortAddress}
          </p>
        </div>

        {/* Right: Product Details & Actions */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <p className="text-xs sm:text-sm text-[#664D59]">
              <span className="font-semibold text-[#C81E68]">{product.brand}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{product.subCategory}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{product.availability}</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C] leading-tight">
              {product.name}
            </h1>
            <p className="text-sm font-medium text-[#7A5E6C]">
              In Stock at New Haven, Enugu Flagship · Online price tags coming soon
            </p>
          </div>

          <p className="text-base text-[#4A3540] leading-relaxed">
            {product.description}
          </p>

          {/* Variant Selector */}
          {product.variants.length > 0 && (
            <div className="space-y-2.5 pt-2">
              <p className="text-sm font-semibold text-[#23141C]">
                Available Options / Variants:{' '}
                <span className="font-normal text-[#C81E68]">{selectedVariant}</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((variant) => {
                  const active = selectedVariant === variant;
                  return (
                    <button
                      key={variant}
                      type="button"
                      onClick={() => setSelectedVariant(variant)}
                      className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium border transition-colors ${
                        active
                          ? 'bg-[#4A153B] border-[#4A153B] text-white'
                          : 'bg-white border-[#E5CED7] text-[#23141C] hover:border-[#C81E68]'
                      }`}
                    >
                      {variant}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Primary Actions */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                addToBag(product.id, selectedVariant);
                setBagDrawerOpen(true);
              }}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors min-h-[48px]"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span>Add to Beauty Bag</span>
            </button>

            <button
              type="button"
              onClick={() => toggleCompare(product.id)}
              aria-pressed={isCompared}
              className={`inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl border text-sm font-semibold transition-colors min-h-[48px] ${
                isCompared
                  ? 'bg-[#4A153B] border-[#4A153B] text-white'
                  : 'bg-white border-[#E5CED7] text-[#4A153B] hover:border-[#C81E68]'
              }`}
            >
              {isCompared ? <Check className="w-4 h-4" /> : <Scale className="w-4 h-4" />}
              <span>{isCompared ? 'In Compare List' : 'Compare'}</span>
            </button>
          </div>

          {/* Ask AI Advisor About This Product */}
          <div className="p-5 rounded-2xl bg-[#FDF4F6] border border-[#F0DAE3] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p className="text-sm font-semibold text-[#4A153B]">
                Unsure if {product.brand} is right for you?
              </p>
              <p className="text-xs text-[#664D59]">
                Ask Nonnie’s Beauty Advisor to compare it against similar options on our shelves.
              </p>
            </div>
            <button
              type="button"
              onClick={() =>
                askAdvisor(
                  `Tell me honestly if "${product.name}" is the best choice for me, and what other product at Nonnies Collection I should compare it against.`
                )
              }
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white border border-[#E5CED7] text-[#C81E68] hover:border-[#C81E68] text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Ask Beauty Advisor</span>
            </button>
          </div>

          {/* Detailed Benefits & Usage */}
          <div className="space-y-5 pt-4 border-t border-[#EFE0E5]">
            <div>
              <h2 className="font-display text-lg font-bold text-[#23141C] mb-2">Best For</h2>
              <p className="text-sm text-[#4A3540]">{product.bestFor.join(' · ')}</p>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#23141C] mb-2">Key Benefits</h2>
              <ul className="space-y-2 text-sm text-[#4A3540]">
                {product.keyBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#C81E68] mt-0.5 shrink-0" aria-hidden="true" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-lg font-bold text-[#23141C] mb-1.5">How to Use</h2>
              <p className="text-sm text-[#4A3540] leading-relaxed">{product.howToUse}</p>
            </div>

            <div className="pt-3 border-t border-[#EFE0E5] flex items-center justify-between text-xs text-[#664D59]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#C81E68]" aria-hidden="true" />
                Pick up at {STORE_INFO.shortAddress}
              </span>
              <Link to="/locate-us" className="font-semibold text-[#C81E68] hover:underline">
                Get Directions
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="pt-10 border-t border-[#EFE0E5] space-y-6">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23141C]">
            Also on the {department?.shortName} Shelf
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((item) => (
              <ProductCard key={item.id} product={item} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
