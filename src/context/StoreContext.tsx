import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/catalog';
import {
  type BagItem,
  getBagSummary,
  toggleCompareList,
  updateBagItem,
} from '../utils/catalogLogic';

interface ToastNotice {
  id: number;
  message: string;
}

interface StoreContextValue {
  bag: BagItem[];
  totalBagUnits: number;
  compareIds: string[];
  bagDrawerOpen: boolean;
  advisorOpen: boolean;
  pendingAdvisorPrompt: string | null;
  toast: ToastNotice | null;
  setBagDrawerOpen: (open: boolean) => void;
  setAdvisorOpen: (open: boolean) => void;
  addToBag: (productId: string, variant?: string) => void;
  changeBagQty: (productId: string, delta: number, variant?: string) => void;
  clearBag: () => void;
  toggleCompare: (productId: string) => void;
  clearCompare: () => void;
  askAdvisor: (prompt: string) => void;
  consumePendingPrompt: () => void;
  showToast: (message: string) => void;
}

const BAG_STORAGE_KEY = 'nonnies_collection_bag_v1';
const COMPARE_STORAGE_KEY = 'nonnies_collection_compare_v1';

const StoreContext = createContext<StoreContextValue | null>(null);

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [bag, setBag] = useState<BagItem[]>(() => loadStoredJson<BagItem[]>(BAG_STORAGE_KEY, []));
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    loadStoredJson<string[]>(COMPARE_STORAGE_KEY, [])
  );
  const [bagDrawerOpen, setBagDrawerOpen] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [pendingAdvisorPrompt, setPendingAdvisorPrompt] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(BAG_STORAGE_KEY, JSON.stringify(bag));
    } catch {
      // ignore storage errors in restricted environments
    }
  }, [bag]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore storage errors
    }
  }, [compareIds]);

  const showToast = useCallback((message: string) => {
    const id = Date.now();
    setToast({ id, message });
    window.setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3200);
  }, []);

  const addToBag = useCallback(
    (productId: string, variant?: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      const chosenVariant = variant ?? product?.variants[0];
      setBag((prev) => updateBagItem(prev, productId, 1, chosenVariant));
      if (product) {
        showToast(`Added ${product.name} to your Beauty Bag`);
      }
    },
    [showToast]
  );

  const changeBagQty = useCallback((productId: string, delta: number, variant?: string) => {
    setBag((prev) => updateBagItem(prev, productId, delta, variant));
  }, []);

  const clearBag = useCallback(() => {
    setBag([]);
    showToast('Beauty Bag cleared');
  }, [showToast]);

  const toggleCompare = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setCompareIds((prev) => {
        const result = toggleCompareList(prev, productId, 3);
        if (result.status === 'limit-reached') {
          showToast('You can compare up to 3 products at once. Open Compare to swap one.');
        } else if (result.status === 'added' && product) {
          showToast(`Added ${product.name} to Compare (${result.ids.length}/3)`);
        } else if (result.status === 'removed' && product) {
          showToast(`Removed ${product.name} from Compare`);
        }
        return result.ids;
      });
    },
    [showToast]
  );

  const clearCompare = useCallback(() => {
    setCompareIds([]);
    showToast('Comparison list cleared');
  }, [showToast]);

  const askAdvisor = useCallback((prompt: string) => {
    setPendingAdvisorPrompt(prompt);
    setAdvisorOpen(true);
  }, []);

  const consumePendingPrompt = useCallback(() => {
    setPendingAdvisorPrompt(null);
  }, []);

  const bagSummary = useMemo(() => getBagSummary(bag, PRODUCTS), [bag]);

  const value = useMemo<StoreContextValue>(
    () => ({
      bag,
      totalBagUnits: bagSummary.totalUnits,
      compareIds,
      bagDrawerOpen,
      advisorOpen,
      pendingAdvisorPrompt,
      toast,
      setBagDrawerOpen,
      setAdvisorOpen,
      addToBag,
      changeBagQty,
      clearBag,
      toggleCompare,
      clearCompare,
      askAdvisor,
      consumePendingPrompt,
      showToast,
    }),
    [
      bag,
      bagSummary.totalUnits,
      compareIds,
      bagDrawerOpen,
      advisorOpen,
      pendingAdvisorPrompt,
      toast,
      addToBag,
      changeBagQty,
      clearBag,
      toggleCompare,
      clearCompare,
      askAdvisor,
      consumePendingPrompt,
      showToast,
    ]
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
