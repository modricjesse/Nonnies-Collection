import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Megaphone, MessageCircle, Scale, Sparkles, Truck } from 'lucide-react';
import { DEPARTMENTS, NIGERIA_ZONES, PRODUCTS, STORE_INFO } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { StoreImage } from '../components/StoreImage';

const QUICK_COMPARISONS = [
  {
    label: 'Sebamed vs Dove vs St. Ives',
    prompt: 'I am confused between Sebamed Liquid Wash, Dove 0%, and St. Ives body wash. Which is best for glowing sensitive skin in Nigeria?',
  },
  {
    label: 'Mega Growth vs ORS Olive Oil',
    prompt: 'Should I pick Mega Growth Anti-Damage Relaxer or ORS Olive Oil No-Lye Relaxer for thick hair?',
  },
  {
    label: 'Darling 82" vs X-Pression',
    prompt: 'Help me decide between Darling Superstar 82" Kanekalon and X-Pression Collection for long knotless braids.',
  },
];

export function HomePage() {
  const { askAdvisor } = useStore();
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 6);

  return (
    <div className="space-y-20">
      {/* 1. Storefront Campaign Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FDF1F5] via-[#FFF8F5] to-[#FFFDFB] border-b border-[#EFE0E5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Left Copy Column */}
            <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
              <p className="text-sm font-semibold text-[#C81E68] tracking-wide">
                New Haven, Enugu · Beauty for Every Woman in Nigeria
              </p>

              <h1 className="font-display text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#2D0E24]">
                Every Shade of Glow, Hair &amp; Daily Care in One Colorful Beauty Shop.
              </h1>

              <p className="text-base sm:text-lg text-[#563C49] leading-relaxed max-w-xl">
                Step inside Nonnies Collection — stocked floor-to-ceiling with genuine Sebamed
                skincare, Darling 82&quot; &amp; Lush attachments, Mega Growth &amp; ORS hair care,
                signature perfumes, Romantic May lipsticks, and trusted daily essentials.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/shop"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <span>Explore All Products</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>

                <button
                  type="button"
                  onClick={() =>
                    askAdvisor(
                      'Hi Nonnie’s Beauty Advisor! Can you help me pick the best skincare and hair products for my routine?'
                    )
                  }
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white border border-[#E5C9D4] hover:border-[#C81E68] text-[#4A153B] hover:text-[#C81E68] text-sm font-semibold transition-colors whitespace-nowrap min-h-[46px]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask Beauty Advisor</span>
                </button>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#664D59]">
                <span>{STORE_INFO.shortAddress}</span>
                <span aria-hidden="true">·</span>
                <span>No sign-in required to shop</span>
                <span aria-hidden="true">·</span>
                <Link to="/locate-us" className="text-[#C81E68] font-semibold hover:underline">
                  View Nigeria Map
                </Link>
              </div>
            </div>

            {/* Right Real Store Photography Mosaic */}
            <div className="lg:col-span-6 grid grid-cols-12 gap-3 min-h-[380px] lg:min-h-[460px]">
              <Link
                to="/fragrances"
                className="col-span-7 relative rounded-2xl overflow-hidden bg-[#FCE8F0] group"
              >
                <StoreImage
                  src="/assets/aistudio/1004345424_cbd45991.jpg"
                  alt="Sebamed skincare and luxury perfumes displayed in Nonnies Collection glass cabinet"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#230B1B]/85 via-[#230B1B]/40 to-transparent p-4">
                  <p className="text-xs text-[#F9C6DC] font-medium">Glass Cabinet</p>
                  <p className="font-display text-base font-semibold text-white">
                    Sebamed &amp; Fine Perfumes
                  </p>
                </div>
              </Link>

              <div className="col-span-5 grid grid-rows-2 gap-3">
                <Link
                  to="/hair-attachments"
                  className="relative rounded-2xl overflow-hidden bg-[#F9ECF4] group"
                >
                  <StoreImage
                    src="/assets/aistudio/1004345422_ba162e6c.jpg"
                    alt="Wall of Darling Superstar 82 inch Kanekalon braiding attachments"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#230B1B]/85 via-[#230B1B]/35 to-transparent p-3.5">
                    <p className="font-display text-sm font-semibold text-white">
                      Darling &amp; Lush Hair
                    </p>
                  </div>
                </Link>

                <Link
                  to="/makeup-nails"
                  className="relative rounded-2xl overflow-hidden bg-[#FDF1EC] group"
                >
                  <StoreImage
                    src="/assets/aistudio/1004345426_5389c92f.jpg"
                    alt="Romantic May matte lipsticks, gel polish, body mists, and roll-ons counter"
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#230B1B]/85 via-[#230B1B]/35 to-transparent p-3.5">
                    <p className="font-display text-sm font-semibold text-white">
                      Makeup, Nails &amp; Mists
                    </p>
                  </div>
                </Link>
              </div>
            </div>
          </div>

          {/* Full-width 4-Column Store Highlights Strip */}
          <div className="mt-10 pt-8 border-t border-[#EEDAE2] grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="font-display text-2xl font-bold text-[#C81E68] tabular-nums">6</p>
              <p className="text-sm font-semibold text-[#23141C]">Curated Beauty Worlds</p>
              <p className="text-xs text-[#664D59] mt-0.5">Skincare, wigs, hair care, makeup, scents &amp; daily care</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#7A1C54] tabular-nums">
                {PRODUCTS.length}+
              </p>
              <p className="text-sm font-semibold text-[#23141C]">Authentic Shelf Favorites</p>
              <p className="text-xs text-[#664D59] mt-0.5">Genuine brands photographed straight from our store</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#D97724] tabular-nums">
                {NIGERIA_ZONES.length} Zones
              </p>
              <p className="text-sm font-semibold text-[#23141C]">Built for All of Nigeria</p>
              <p className="text-xs text-[#664D59] mt-0.5">Flagship in New Haven, Enugu · Nationwide reach</p>
            </div>
            <div>
              <p className="font-display text-2xl font-bold text-[#E25245]">24/7</p>
              <p className="text-sm font-semibold text-[#23141C]">AI Beauty Comparison Help</p>
              <p className="text-xs text-[#664D59] mt-0.5">Torn between 2 or 3 products? Ask our smart advisor</p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Shop by Colorful Department (All 6 Dedicated Pages) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#C81E68]">Explore the Store Shelves</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
              Six Vibrant Departments Under One Roof
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E68] hover:text-[#A01451] whitespace-nowrap"
          >
            <span>Browse Full Catalog</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept) => (
            <Link
              key={dept.slug}
              to={dept.route}
              className="group rounded-2xl overflow-hidden border border-[#EFE0E5] flex flex-col transition-transform duration-200 hover:-translate-y-1 hover:shadow-lg"
              style={{ backgroundColor: dept.surfaceTint }}
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <StoreImage
                  src={dept.heroPhoto}
                  alt={dept.heroAlt}
                  fallbackTitle={dept.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#230B1B]/65 via-transparent to-transparent" />
                <span
                  className="absolute bottom-3 left-4 font-display text-xl font-bold text-white"
                >
                  {dept.name}
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div className="space-y-1.5">
                  <p className="text-sm font-semibold" style={{ color: dept.accentHex }}>
                    {dept.tagline}
                  </p>
                  <p className="text-sm text-[#4F3743] leading-relaxed line-clamp-2">
                    {dept.description}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-black/5 text-xs font-semibold text-[#23141C]">
                  <span className="truncate">{dept.highlights.join(' · ')}</span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 ml-2 transition-transform group-hover:translate-x-1"
                    style={{ color: dept.accentHex }}
                    aria-hidden="true"
                  />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Featured Bestsellers Straight From the Shelves */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div className="space-y-1.5">
            <p className="text-sm font-semibold text-[#C81E68]">Customer Favorites</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
              Trending on Our Enugu Shelves Right Now
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E68] hover:text-[#A01451] whitespace-nowrap"
          >
            <span>See All {PRODUCTS.length} Products</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* 4. AI Beauty Advisor & Side-by-Side Comparison Spotlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#4A153B] text-white overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-10 lg:p-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-sm font-semibold text-[#F9B4D0]">
                Smart Shopping Concierge
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold leading-tight text-white">
                Confused Between Two or Three Products? Let Nonnie’s Beauty Advisor Help.
              </h2>
              <p className="text-base text-[#F2D9E5] leading-relaxed max-w-2xl">
                Not sure whether Sebamed or Dove suits your skin best, or torn between Darling 82&quot;
                and X-Pression for your next braids? Chat with our Beauty Advisor or compare up to 3
                products side-by-side in seconds.
              </p>

              <div className="flex flex-wrap gap-2.5 pt-1">
                {QUICK_COMPARISONS.map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => askAdvisor(item.prompt)}
                    className="px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs sm:text-sm font-medium transition-colors text-left"
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  to="/beauty-advisor"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E83E8C] hover:bg-[#D12A76] text-white text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Sparkles className="w-4 h-4" aria-hidden="true" />
                  <span>Open Beauty Advisor</span>
                </Link>
                <Link
                  to="/compare"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white text-[#4A153B] hover:bg-[#FDF4F6] text-sm font-semibold transition-colors whitespace-nowrap"
                >
                  <Scale className="w-4 h-4" aria-hidden="true" />
                  <span>Compare Products Side-by-Side</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden aspect-[4/3] border border-white/15">
                <StoreImage
                  src="/assets/aistudio/1004345428_363f3f28.jpg"
                  alt="Full shelf of body washes, relaxers, and hair care products at Nonnies Collection"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Visit Our Enugu Flagship, Delivery Waitlist & Broadcast Hub */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Nigeria Store Map */}
          <div className="bg-white border border-[#EFE0E5] rounded-2xl overflow-hidden flex flex-col">
            <div className="aspect-[16/10] overflow-hidden bg-[#FDF4F6]">
              <StoreImage
                src="/assets/aistudio/1004345594_17ad954e.jpg"
                alt="Storefront entrance of Nonnies Collection at No 4 Chime Avenue, New Haven, Enugu"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#C81E68]">Visit Us in Enugu State</p>
                <h3 className="font-display text-2xl font-bold text-[#23141C]">
                  Find No 4 Chime Avenue, New Haven
                </h3>
                <p className="text-sm text-[#5A424E] leading-relaxed">
                  Use our Nigeria-focused interactive Google Map to get turn-by-turn driving
                  directions straight to our doors from Enugu, Awka, Onitsha, Owerri, Port
                  Harcourt, Lagos, or Abuja.
                </p>
              </div>
              <Link
                to="/locate-us"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#C81E68] hover:text-[#A01451]"
              >
                <MapPin className="w-4 h-4" aria-hidden="true" />
                <span>Open Interactive Nigeria Map</span>
              </Link>
            </div>
          </div>

          {/* Card 2: Broadcast & Ads Hub */}
          <div className="bg-[#FDF5ED] border border-[#F3DFCC] rounded-2xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#D97724]/15 text-[#B45D13] flex items-center justify-center">
                <Megaphone className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#B45D13]">Spread the Word Nationwide</p>
              <h3 className="font-display text-2xl font-bold text-[#23141C]">
                Nigerian Ads &amp; Broadcast Hub
              </h3>
              <p className="text-sm text-[#5A424E] leading-relaxed">
                Ready-to-launch campaign listings, ad copy, shareable promotional cards, and UTM
                links built to promote Nonnies Collection on Jiji.ng, BellaNaija, Nairaland, Pulse
                Nigeria, Instagram, and WhatsApp.
              </p>
            </div>
            <Link
              to="/promote"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#B45D13] hover:text-[#8E470C]"
            >
              <span>Launch Promotional Broadcasts</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Card 3: Nationwide Delivery Coming Soon + Story */}
          <div className="bg-[#FDF1F5] border border-[#F3D7E2] rounded-2xl p-6 flex flex-col justify-between space-y-5">
            <div className="space-y-3">
              <div className="w-11 h-11 rounded-xl bg-[#C81E68]/12 text-[#C81E68] flex items-center justify-center">
                <Truck className="w-5 h-5" aria-hidden="true" />
              </div>
              <p className="text-xs font-semibold text-[#C81E68]">Coming Soon Across 36 States</p>
              <h3 className="font-display text-2xl font-bold text-[#23141C]">
                Nationwide Nigeria Delivery
              </h3>
              <p className="text-sm text-[#5A424E] leading-relaxed">
                Doorstep delivery across South-South, South-East, South-West, North-Central,
                North-West, and North-East Nigeria is on the way. Join the early access list for
                your state!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <Link
                to="/delivery-coming-soon"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E68] hover:text-[#A01451]"
              >
                <span>Join Delivery Waitlist</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium text-[#4A153B] hover:text-[#C81E68]"
              >
                Tour Our Shop Gallery
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
