import { Link } from 'react-router-dom';
import { Plus, ShoppingBag, Sparkles, Trash2, X } from 'lucide-react';
import { PRODUCTS, getDepartmentBySlug } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { StoreImage } from '../components/StoreImage';

const POPULAR_PRESETS = [
  {
    title: 'Body Wash Showdown',
    subtitle: 'Sensitive care vs citrus glow vs creamy moisture',
    ids: ['sebamed-liquid-wash', 'st-ives-body-wash', 'dove-nourishing-wash'],
  },
  {
    title: 'Relaxer & Curl Care',
    subtitle: 'Mega Growth vs ORS Olive Oil vs Curl La La',
    ids: ['mega-growth-relaxer', 'ors-olive-oil-relaxer', 'curl-la-la-custard'],
  },
  {
    title: 'Signature Perfumes',
    subtitle: '24K White vs Riggs Dynamo vs Imperio Way',
    ids: ['24k-white-oud', 'riggs-london-dynamo', 'imperio-way-smart-827'],
  },
  {
    title: 'Braiding Hair Comparison',
    subtitle: 'Darling 82" vs Lush Hair vs X-Pression',
    ids: ['darling-superstar-82', 'lush-hair-extensions', 'xpression-collection'],
  },
];

export function ComparePage() {
  const { compareIds, toggleCompare, clearCompare, addToBag, askAdvisor } = useStore();

  const selectedProducts = compareIds
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const applyPreset = (ids: string[]) => {
    clearCompare();
    ids.forEach((id) => {
      toggleCompare(id);
    });
  };

  const handleAskAdvisorVerdict = () => {
    const names = selectedProducts.map((p) => p.name).join(' vs ');
    askAdvisor(
      `I am torn between these products at Nonnies Collection: ${names}. Compare them clearly for me and help me decide which one to buy!`
    );
  };

  const unselectedProducts = PRODUCTS.filter((p) => !compareIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#EFE0E5]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#C81E68]">Side-by-Side Decision Studio</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
            Compare Up to 3 Products Before You Buy
          </h1>
          <p className="text-sm sm:text-base text-[#5A424E]">
            Torn between two body washes, relaxers, braiding packs, or perfumes? Line them up side
            by side and let Nonnie’s AI Beauty Advisor give you a tailored verdict.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {selectedProducts.length >= 2 && (
            <button
              type="button"
              onClick={handleAskAdvisorVerdict}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors whitespace-nowrap"
            >
              <Sparkles className="w-4 h-4" aria-hidden="true" />
              <span>Ask AI Advisor to Pick for Me</span>
            </button>
          )}
          {selectedProducts.length > 0 && (
            <button
              type="button"
              onClick={clearCompare}
              className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl border border-[#E5CED7] bg-white text-[#664D59] hover:text-[#C81E68] text-sm font-medium whitespace-nowrap"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              <span>Clear All</span>
            </button>
          )}
        </div>
      </div>

      {/* Quick Comparison Presets */}
      <div className="space-y-3">
        <h2 className="font-display text-lg font-bold text-[#23141C]">
          Popular Shopper Matchups
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {POPULAR_PRESETS.map((preset) => (
            <button
              key={preset.title}
              type="button"
              onClick={() => applyPreset(preset.ids)}
              className="p-4 rounded-xl bg-[#FDF4F6] hover:bg-[#FAE6EE] border border-[#EFE0E5] text-left transition-colors"
            >
              <p className="font-display text-base font-bold text-[#4A153B]">{preset.title}</p>
              <p className="text-xs text-[#664D59] mt-1">{preset.subtitle}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Side-by-Side Comparison Columns */}
      {selectedProducts.length === 0 ? (
        <div className="rounded-2xl bg-white border border-[#EFE0E5] p-10 text-center space-y-4">
          <h2 className="font-display text-2xl font-bold text-[#23141C]">
            Pick 2 or 3 Products to Start Comparing
          </h2>
          <p className="text-sm text-[#5A424E] max-w-lg mx-auto">
            Click any popular matchup above, or pick products from the quick selector below to see
            their benefits, best-for profile, and variants side by side.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {selectedProducts.map((product) => {
            const dept = getDepartmentBySlug(product.department);
            return (
              <article
                key={product.id}
                className="bg-white border border-[#EFE0E5] rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] bg-[#FDF4F6]">
                  <StoreImage
                    src={product.image}
                    alt={product.imageAlt}
                    className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'}`}
                  />
                  <button
                    type="button"
                    onClick={() => toggleCompare(product.id)}
                    aria-label={`Remove ${product.name} from comparison`}
                    className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#4A153B] hover:text-[#C81E68] shadow-sm inline-flex items-center justify-center"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div className="p-5 flex-1 flex flex-col space-y-4">
                  <div>
                    <p className="text-xs text-[#664D59]">
                      <span className="font-semibold text-[#C81E68]">{product.brand}</span>
                      {' · '}
                      {dept?.shortName}
                    </p>
                    <Link
                      to={`/product/${product.id}`}
                      className="font-display text-xl font-bold text-[#23141C] hover:text-[#C81E68] mt-1 block"
                    >
                      {product.name}
                    </Link>
                  </div>

                  <div className="space-y-3 text-sm flex-1">
                    <div className="pt-3 border-t border-[#F4E8EC]">
                      <p className="text-xs font-semibold text-[#664D59] mb-1">Best For</p>
                      <p className="text-[#23141C]">{product.bestFor.join(' · ')}</p>
                    </div>

                    <div className="pt-3 border-t border-[#F4E8EC]">
                      <p className="text-xs font-semibold text-[#664D59] mb-1">Key Benefits</p>
                      <ul className="space-y-1 text-[#4A3540] text-xs sm:text-sm list-disc pl-4">
                        {product.keyBenefits.map((b) => (
                          <li key={b}>{b}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#F4E8EC]">
                      <p className="text-xs font-semibold text-[#664D59] mb-1">Options / Shades</p>
                      <p className="text-xs text-[#4A3540]">{product.variants.join(', ')}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => addToBag(product.id)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>Add to Beauty Bag</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Quick Product Adder */}
      {selectedProducts.length < 3 && (
        <section className="pt-6 border-t border-[#EFE0E5] space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold text-[#23141C]">
              Add Another Product to Compare ({selectedProducts.length}/3)
            </h2>
            <Link to="/shop" className="text-sm font-semibold text-[#C81E68] hover:underline">
              Browse Full Catalog
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {unselectedProducts.slice(0, 8).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => toggleCompare(item.id)}
                className="p-3.5 rounded-xl bg-white border border-[#EFE0E5] hover:border-[#C81E68] text-left flex items-center justify-between gap-3 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#C81E68]">{item.brand}</p>
                  <p className="text-sm font-semibold text-[#23141C] truncate">{item.name}</p>
                </div>
                <Plus className="w-4 h-4 text-[#C81E68] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
