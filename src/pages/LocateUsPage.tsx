import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Navigation, Store } from 'lucide-react';
import { NIGERIA_ZONES, STORE_INFO } from '../data/catalog';
import { NigeriaStoreMap } from '../components/NigeriaStoreMap';
import { StoreImage } from '../components/StoreImage';

export function LocateUsPage() {
  const [selectedOrigin, setSelectedOrigin] = useState<string>('');
  const [activeZoneId, setActiveZoneId] = useState<string>('south-east');

  const activeZone = NIGERIA_ZONES.find((z) => z.id === activeZoneId) ?? NIGERIA_ZONES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10">
      {/* Page Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-[#EFE0E5]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-sm font-semibold text-[#C81E68]">Nigeria Store Locator</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#23141C]">
            Find Nonnies Collection in New Haven, Enugu
          </h1>
          <p className="text-sm sm:text-base text-[#5A424E]">
            Our interactive map is tailored exclusively for Nigeria. Pick your city or type your
            Nigerian address to get live driving routes straight to No 4 Chime Avenue, New Haven, Enugu.
          </p>
        </div>

        <Link
          to="/delivery-coming-soon"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FDF4F6] border border-[#EFE0E5] text-[#4A153B] hover:border-[#C81E68] hover:text-[#C81E68] text-sm font-semibold whitespace-nowrap"
        >
          <span>Outside Enugu? Join Delivery Waitlist</span>
        </Link>
      </div>

      {/* Map + Store Card Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8">
          <NigeriaStoreMap
            selectedOriginQuery={selectedOrigin}
            onOriginPlaceSelected={(label) => setSelectedOrigin(label)}
          />
        </div>

        <div className="lg:col-span-4 space-y-5">
          {/* Flagship Details Card */}
          <div className="bg-white border border-[#EFE0E5] rounded-2xl overflow-hidden">
            <div className="aspect-[16/10] bg-[#FDF4F6]">
              <StoreImage
                src="/assets/aistudio/1004345594_17ad954e.jpg"
                alt="Storefront of Nonnies Collection at No 4 Chime Avenue, New Haven, Enugu, Enugu State"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[#C81E68]">Enugu State Flagship</p>
                <h2 className="font-display text-xl font-bold text-[#23141C] mt-0.5">
                  {STORE_INFO.name}
                </h2>
              </div>

              <div className="space-y-3 text-sm text-[#4F3743]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#C81E68] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-[#23141C]">{STORE_INFO.address}</p>
                    <p className="text-xs text-[#664D59] mt-0.5">{STORE_INFO.landmark}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#C81E68] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p>{STORE_INFO.hours}</p>
                    <p className="text-xs text-[#664D59]">{STORE_INFO.sundayHours}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Store className="w-4 h-4 text-[#C81E68] mt-0.5 shrink-0" aria-hidden="true" />
                  <p className="text-xs text-[#664D59]">
                    Walk-in friendly · Compare products on your phone, build your Beauty Bag, and
                    pick up effortlessly at the counter.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Route Launcher From All 6 Nigerian Geopolitical Zones */}
          <div className="bg-[#FDF4F6] border border-[#EFE0E5] rounded-2xl p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[#4A153B]">
                Check Driving Distance in Nigeria
              </h3>
              <p className="text-xs text-[#664D59] mt-0.5">
                Select a Nigerian geopolitical zone and tap a city to trace the route to New Haven, Enugu.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {NIGERIA_ZONES.map((zone) => (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActiveZoneId(zone.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                    activeZoneId === zone.id
                      ? 'bg-[#C81E68] text-white'
                      : 'bg-white text-[#4A153B] border border-[#EFE0E5] hover:border-[#C81E68]'
                  }`}
                >
                  {zone.name.replace(' (Flagship Home)', '')}
                </button>
              ))}
            </div>

            <div className="space-y-2 pt-1">
              {activeZone.keyCities.map((city) => {
                const isActive = selectedOrigin === city.searchQuery;
                return (
                  <button
                    key={city.name}
                    type="button"
                    onClick={() => setSelectedOrigin(city.searchQuery)}
                    className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#4A153B] text-white'
                        : 'bg-white text-[#23141C] border border-[#EFE0E5] hover:border-[#C81E68]'
                    }`}
                  >
                    <span>From {city.name}</span>
                    <Navigation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
