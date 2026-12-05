import type { DepartmentSlug, Product } from '../data/catalog';

export interface ProductFilterOptions {
  department?: DepartmentSlug | 'all';
  search?: string;
  availability?: Product['availability'] | 'all';
  featuredOnly?: boolean;
}

export interface BagItem {
  productId: string;
  quantity: number;
  selectedVariant?: string;
}

export interface BagSummary {
  totalUnits: number;
  uniqueItems: number;
  departmentCounts: Record<string, number>;
}

export interface CampaignUrlInput {
  baseUrl: string;
  platformId: string;
  zoneId: string;
  campaignSlug: string;
}

export interface WaitlistFormInput {
  fullName: string;
  phone: string;
  state: string;
  zoneId: string;
  preferredDepartment: string;
}

export interface WaitlistValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof WaitlistFormInput, string>>;
}

export function filterProducts(
  products: Product[],
  options: ProductFilterOptions
): Product[] {
  const query = (options.search ?? '').trim().toLowerCase();

  return products.filter((product) => {
    if (options.department && options.department !== 'all' && product.department !== options.department) {
      return false;
    }
    if (options.availability && options.availability !== 'all' && product.availability !== options.availability) {
      return false;
    }
    if (options.featuredOnly && !product.featured) {
      return false;
    }
    if (query.length > 0) {
      const haystack = [
        product.name,
        product.brand,
        product.subCategory,
        product.shortDesc,
        product.description,
        ...product.bestFor,
        ...product.variants,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(query)) {
        return false;
      }
    }
    return true;
  });
}

export function toggleCompareList(
  currentIds: string[],
  productId: string,
  maxItems = 3
): { ids: string[]; status: 'added' | 'removed' | 'limit-reached' } {
  if (currentIds.includes(productId)) {
    return {
      ids: currentIds.filter((id) => id !== productId),
      status: 'removed',
    };
  }
  if (currentIds.length >= maxItems) {
    return {
      ids: currentIds,
      status: 'limit-reached',
    };
  }
  return {
    ids: [...currentIds, productId],
    status: 'added',
  };
}

export function updateBagItem(
  bag: BagItem[],
  productId: string,
  delta: number,
  selectedVariant?: string
): BagItem[] {
  const existingIndex = bag.findIndex(
    (item) =>
      item.productId === productId &&
      (selectedVariant === undefined || item.selectedVariant === selectedVariant)
  );

  if (existingIndex === -1) {
    if (delta <= 0) return bag;
    return [...bag, { productId, quantity: delta, selectedVariant }];
  }

  const nextQty = bag[existingIndex].quantity + delta;
  if (nextQty <= 0) {
    return bag.filter((_, idx) => idx !== existingIndex);
  }

  return bag.map((item, idx) =>
    idx === existingIndex ? { ...item, quantity: nextQty } : item
  );
}

export function getBagSummary(bag: BagItem[], products: Product[]): BagSummary {
  const productLookup: Record<string, Product> = {};
  for (const p of products) {
    productLookup[p.id] = p;
  }

  let totalUnits = 0;
  const departmentCounts: Record<string, number> = {};

  for (const item of bag) {
    if (item.quantity <= 0) continue;
    totalUnits += item.quantity;
    const product = productLookup[item.productId];
    if (product) {
      departmentCounts[product.department] =
        (departmentCounts[product.department] ?? 0) + item.quantity;
    }
  }

  return {
    totalUnits,
    uniqueItems: bag.filter((i) => i.quantity > 0).length,
    departmentCounts,
  };
}

export function buildCampaignUrl(input: CampaignUrlInput): string {
  const cleanBase = input.baseUrl.trim().replace(/\/+$/, '') || 'https://nonniescollection.ng';
  const cleanCampaign =
    input.campaignSlug
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || 'glow-launch';

  const params = new URLSearchParams({
    utm_source: input.platformId.trim().toLowerCase(),
    utm_medium: 'nigeria_broadcast',
    utm_campaign: cleanCampaign,
    utm_region: input.zoneId.trim().toLowerCase(),
  });

  return `${cleanBase}/?${params.toString()}`;
}

export function validateWaitlistSubmission(
  input: WaitlistFormInput
): WaitlistValidationResult {
  const errors: Partial<Record<keyof WaitlistFormInput, string>> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Please enter your full name.';
  }

  const digits = input.phone.replace(/[\s\-()]/g, '');
  const isValidNigerianPhone = /^(\+?234|0)[789][01]\d{8}$/.test(digits);
  if (!digits) {
    errors.phone = 'Please enter your Nigerian WhatsApp or phone number.';
  } else if (!isValidNigerianPhone) {
    errors.phone = 'Enter a valid Nigerian number (e.g., 0803 123 4567 or +234 803 123 4567).';
  }

  if (!input.state.trim()) {
    errors.state = 'Please select your state in Nigeria.';
  }

  if (!input.zoneId.trim()) {
    errors.zoneId = 'Please select your Nigerian geopolitical zone.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function formatStoreContextForAI(products: Product[]): string {
  return products
    .map(
      (p) =>
        `- [${p.id}] ${p.name} (Brand: ${p.brand}, Department: ${p.department}, Subcategory: ${p.subCategory}) | Best for: ${p.bestFor.join(', ')} | Benefits: ${p.keyBenefits.join('; ')} | Variants: ${p.variants.join(', ')}`
    )
    .join('\n');
}
