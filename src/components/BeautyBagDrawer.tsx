import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Check, Copy, MapPin, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { PRODUCTS, STORE_INFO } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { StoreImage } from './StoreImage';

export function BeautyBagDrawer() {
  const {
    bag,
    totalBagUnits,
    bagDrawerOpen,
    setBagDrawerOpen,
    changeBagQty,
    clearBag,
    showToast,
  } = useStore();
  const [copied, setCopied] = useState(false);

  if (!bagDrawerOpen) return null;

  const bagProducts = bag
    .map((item) => ({
      ...item,
      product: PRODUCTS.find((p) => p.id === item.productId),
    }))
    .filter((entry): entry is typeof entry & { product: NonNullable<typeof entry.product> } =>
      Boolean(entry.product)
    );

  const handleCopyShoppingList = async () => {
    const lines = [
      `My Nonnies Collection Beauty Bag (${STORE_INFO.shortAddress})`,
      ...bagProducts.map(
        (entry, i) =>
          `${i + 1}. ${entry.product.name}${entry.selectedVariant ? ` (${entry.selectedVariant})` : ''} — Qty: ${entry.quantity}`
      ),
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      setCopied(true);
      showToast('Beauty Bag list copied! Bring or share it with Nonnies Collection.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Unable to access clipboard — you can view your list here anytime.');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#23141C]/45 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-label="Your Nonnies Collection Beauty Bag"
    >
      <div
        className="flex-1"
        onClick={() => setBagDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className="w-full max-w-md bg-[#FFFDFB] h-full shadow-2xl flex flex-col border-l border-[#EFE0E5]">
        <div className="px-6 py-5 border-b border-[#EFE0E5] flex items-center justify-between">
          <div>
            <h2 className="font-display text-xl font-bold text-[#4A153B]">
              Your Beauty Bag
            </h2>
            <p className="text-xs text-[#664D59] tabular-nums">
              {totalBagUnits} {totalBagUnits === 1 ? 'item' : 'items'} saved for in-store pickup or inquiry
            </p>
          </div>
          <button
            type="button"
            onClick={() => setBagDrawerOpen(false)}
            aria-label="Close Beauty Bag"
            className="w-10 h-10 rounded-lg inline-flex items-center justify-center text-[#4A153B] hover:bg-[#FDF4F6]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4">
          {bagProducts.length === 0 ? (
            <div className="text-center py-14 space-y-4">
              <div className="w-14 h-14 mx-auto rounded-full bg-[#FDF4F6] flex items-center justify-center text-[#C81E68]">
                <ShoppingBag className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-display text-lg font-semibold text-[#23141C]">
                  Your Beauty Bag is empty
                </p>
                <p className="text-sm text-[#664D59] max-w-xs mx-auto">
                  Add skincare, braiding attachments, perfumes, or daily essentials to prepare your
                  shopping list for Nonnies Collection.
                </p>
              </div>
              <Link
                to="/shop"
                onClick={() => setBagDrawerOpen(false)}
                className="inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#C81E68] text-white text-sm font-semibold hover:bg-[#A01451] transition-colors"
              >
                Explore All Products
              </Link>
            </div>
          ) : (
            bagProducts.map((entry) => (
              <div
                key={`${entry.productId}-${entry.selectedVariant ?? 'default'}`}
                className="flex gap-4 pb-4 border-b border-[#F4E8EC]"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden bg-[#FDF4F6] shrink-0">
                  <StoreImage
                    src={entry.product.image}
                    alt={entry.product.imageAlt}
                    className={`w-full h-full object-cover ${entry.product.imagePosition ?? 'object-center'}`}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-[#C81E68]">{entry.product.brand}</p>
                  <Link
                    to={`/product/${entry.product.id}`}
                    onClick={() => setBagDrawerOpen(false)}
                    className="text-sm font-semibold text-[#23141C] hover:text-[#C81E68] line-clamp-2"
                  >
                    {entry.product.name}
                  </Link>
                  {entry.selectedVariant && (
                    <p className="text-xs text-[#664D59] mt-0.5">{entry.selectedVariant}</p>
                  )}
                  <div className="mt-2.5 flex items-center justify-between">
                    <div className="inline-flex items-center border border-[#E5CED7] rounded-lg bg-white">
                      <button
                        type="button"
                        onClick={() => changeBagQty(entry.productId, -1, entry.selectedVariant)}
                        aria-label={`Decrease quantity of ${entry.product.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#4A153B] hover:bg-[#FDF4F6]"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="px-2.5 text-xs font-semibold tabular-nums text-[#23141C]">
                        {entry.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => changeBagQty(entry.productId, 1, entry.selectedVariant)}
                        aria-label={`Increase quantity of ${entry.product.name}`}
                        className="w-8 h-8 inline-flex items-center justify-center text-[#4A153B] hover:bg-[#FDF4F6]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <span className="text-xs text-[#664D59]">In-store tag</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {bagProducts.length > 0 && (
          <div className="px-6 py-5 border-t border-[#EFE0E5] bg-[#FDF8FA] space-y-3">
            <p className="text-xs text-[#664D59] leading-relaxed">
              Online price tags & nationwide checkout are launching soon. Copy your shopping list
              for fast pickup at {STORE_INFO.shortAddress}.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={handleCopyShoppingList}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#C81E68] hover:bg-[#A01451] text-white text-sm font-semibold transition-colors"
              >
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Shopping List Copied' : 'Copy Shopping List'}</span>
              </button>
              <div className="flex items-center gap-2">
                <Link
                  to="/locate-us"
                  onClick={() => setBagDrawerOpen(false)}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border border-[#E5CED7] bg-white text-[#4A153B] text-xs font-semibold hover:border-[#C81E68] hover:text-[#C81E68] transition-colors"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Directions to Shop</span>
                </Link>
                <button
                  type="button"
                  onClick={clearBag}
                  aria-label="Clear all items from Beauty Bag"
                  className="inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-lg border border-[#E5CED7] bg-white text-[#664D59] text-xs font-medium hover:text-[#C81E68] hover:border-[#C81E68] transition-colors"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
