import { Link } from 'react-router-dom';
import { Check, Scale, ShoppingBag } from 'lucide-react';
import type { Product } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { StoreImage } from './StoreImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToBag, toggleCompare, compareIds } = useStore();
  const isCompared = compareIds.includes(product.id);

  return (
    <article className="group bg-white border border-[#EFE0E5] rounded-2xl overflow-hidden flex flex-col transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <Link
        to={`/product/${product.id}`}
        className="block relative aspect-[4/3] overflow-hidden bg-[#FDF4F6]"
      >
        <StoreImage
          src={product.image}
          alt={product.imageAlt}
          fallbackTitle={product.name}
          className={`w-full h-full object-cover ${product.imagePosition ?? 'object-center'} transition-transform duration-300 group-hover:scale-105`}
        />
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        {/* Clean unboxed metadata (Zero-Pill Discipline) */}
        <div className="flex items-center gap-1.5 text-xs text-[#664D59] mb-1.5 truncate">
          <span className="font-semibold text-[#C81E68]">{product.brand}</span>
          <span aria-hidden="true">·</span>
          <span className="truncate">{product.subCategory}</span>
          <span aria-hidden="true">·</span>
          <span className="shrink-0">{product.availability}</span>
        </div>

        <h3 className="font-display text-lg font-semibold text-[#23141C] leading-snug mb-2">
          <Link
            to={`/product/${product.id}`}
            className="hover:text-[#C81E68] transition-colors"
          >
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-[#5A424E] leading-relaxed line-clamp-2 mb-4 flex-1">
          {product.shortDesc}
        </p>

        <p className="text-xs text-[#7A5E6C] mb-4">
          Available in Enugu store · Price tag coming soon
        </p>

        <div className="flex items-center gap-2 pt-3 border-t border-[#F4E8EC]">
          <button
            type="button"
            onClick={() => addToBag(product.id)}
            aria-label={`Add ${product.name} to Beauty Bag`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg bg-[#C81E68] hover:bg-[#A01451] text-white text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px]"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Add to Bag</span>
          </button>

          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={
              isCompared
                ? `Remove ${product.name} from Compare`
                : `Compare ${product.name}`
            }
            aria-pressed={isCompared}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-lg border text-xs font-semibold transition-colors whitespace-nowrap min-h-[40px] ${
              isCompared
                ? 'bg-[#4A153B] border-[#4A153B] text-white'
                : 'bg-[#FFFDFB] border-[#E5CED7] text-[#4A153B] hover:border-[#C81E68] hover:text-[#C81E68]'
            }`}
          >
            {isCompared ? (
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
            ) : (
              <Scale className="w-3.5 h-3.5" aria-hidden="true" />
            )}
            <span>{isCompared ? 'Compared' : 'Compare'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
