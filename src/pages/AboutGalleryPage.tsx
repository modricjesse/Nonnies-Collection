import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, MessageCircle, X } from 'lucide-react';
import { STORE_INFO, STORE_PHOTOS, type StorePhoto } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { StoreImage } from '../components/StoreImage';

export function AboutGalleryPage() {
  const { askAdvisor } = useStore();
  const [selectedPhoto, setSelectedPhoto] = useState<StorePhoto | null>(null);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      {/* Editorial Story Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-sm font-semibold text-[#C81E68]">Our Story · New Haven, Enugu</p>
          <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#23141C] leading-tight">
            Born to Celebrate Everyday Nigerian Beauty Without Compromise.
          </h1>
          <p className="text-base text-[#4F3743] leading-relaxed">
            Nonnies Collection was built with one joyful promise: Nigerian women deserve a colorful,
            welcoming beauty shop where every single item on the shelf is genuine—from clinical
            Sebamed pH 5.5 washes and raw African Black Soap to Darling 82&quot; Kanekalon braids,
            24K White perfumes, Romantic May lipsticks, and daily sanitary care.
          </p>
          <p className="text-sm sm:text-base text-[#5A424E] leading-relaxed">
            Located at <span className="font-semibold text-[#23141C]">{STORE_INFO.address}</span>,
            our shelves are thoughtfully organized so you can discover everything for your crown,
            skin, scent, and family in one effortless stop—whether you walk into our New Haven beauty shop
            or explore from across South-East, South-South, South-West, and Northern Nigeria.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <Link
              to="/locate-us"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors"
            >
              <MapPin className="w-4 h-4" aria-hidden="true" />
              <span>Visit No 4 Chime Avenue, New Haven</span>
            </Link>
            <button
              type="button"
              onClick={() =>
                askAdvisor('Tell me about Nonnies Collection and what makes your skincare and hair shelves special!')
              }
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white border border-[#E5CED7] hover:border-[#C81E68] text-[#4A153B] text-sm font-semibold transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Chat With Beauty Advisor</span>
            </button>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-3 min-h-[360px]">
          <div className="rounded-2xl overflow-hidden bg-[#FDF4F6]">
            <StoreImage
              src="/assets/aistudio/1004345594_17ad954e.jpg"
              alt="Nonnies Collection storefront in New Haven, Enugu, Enugu State"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="rounded-2xl overflow-hidden bg-[#FDF4F6]">
            <StoreImage
              src="/assets/aistudio/1004345418_9c9fb544.jpg"
              alt="Inside Nonnies Collection glass skincare and perfume showcase"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Complete 8-Photo Real Store Shelf Tour */}
      <section className="space-y-6 pt-8 border-t border-[#EFE0E5]">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#C81E68]">Real Beauty Shop Photography</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#23141C]">
              Tour Our Real Shelves in New Haven, Enugu
            </h2>
          </div>
          <Link
            to="/shop"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C81E68] hover:underline"
          >
            <span>Shop All Stocked Items</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {STORE_PHOTOS.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className="group text-left bg-white border border-[#EFE0E5] rounded-2xl overflow-hidden flex flex-col hover:border-[#C81E68] transition-colors"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#FDF4F6]">
                <StoreImage
                  src={photo.src}
                  alt={photo.caption}
                  fallbackTitle={photo.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="p-4 space-y-1 flex-1">
                <p className="text-xs font-semibold text-[#C81E68]">{photo.section}</p>
                <h3 className="font-display text-base font-bold text-[#23141C]">{photo.title}</h3>
                <p className="text-xs text-[#664D59] line-clamp-2">{photo.caption}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 bg-[#23141C]/80 backdrop-blur-xs flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={selectedPhoto.title}
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative max-h-[65vh] overflow-hidden bg-[#23141C]">
              <StoreImage
                src={selectedPhoto.src}
                alt={selectedPhoto.caption}
                className="w-full h-full max-h-[65vh] object-contain"
              />
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo preview"
                className="absolute top-3 right-3 w-10 h-10 rounded-full bg-white/95 text-[#23141C] hover:text-[#C81E68] inline-flex items-center justify-center shadow"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="p-6 space-y-1.5">
              <p className="text-xs font-semibold text-[#C81E68]">{selectedPhoto.section}</p>
              <h3 className="font-display text-xl font-bold text-[#23141C]">
                {selectedPhoto.title}
              </h3>
              <p className="text-sm text-[#5A424E]">{selectedPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
