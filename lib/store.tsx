"use client";

/* Cart & Wishlist store — React Context + localStorage persistence */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct, type Product } from "./products";

export interface CartLine {
  slug: string;
  size: string;
  color: string; // color name (Persian)
  qty: number;
}

interface StoreValue {
  cart: CartLine[];
  wishlist: string[];
  ready: boolean;
  cartCount: number;
  cartSubtotal: number;
  addToCart: (slug: string, size: string, color: string, qty?: number) => void;
  setQty: (slug: string, size: string, color: string, qty: number) => void;
  removeLine: (slug: string, size: string, color: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  inWishlist: (slug: string) => boolean;
  cartDetailed: (CartLine & { product: Product })[];
}

const StoreCtx = createContext<StoreValue | null>(null);

const CART_KEY = "mv-cart-v1";
const WISH_KEY = "mv-wishlist-v1";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — keep in-memory */
  }
}

const lineKey = (l: Pick<CartLine, "slug" | "size" | "color">) =>
  `${l.slug}__${l.size}__${l.color}`;

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  // hydrate once on client
  useEffect(() => {
    setCart(read<CartLine[]>(CART_KEY, []));
    setWishlist(read<string[]>(WISH_KEY, []));
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) write(CART_KEY, cart);
  }, [cart, ready]);

  useEffect(() => {
    if (ready) write(WISH_KEY, wishlist);
  }, [wishlist, ready]);

  const addToCart = useCallback(
    (slug: string, size: string, color: string, qty = 1) => {
      setCart((prev) => {
        const idx = prev.findIndex(
          (l) => l.slug === slug && l.size === size && l.color === color
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], qty: Math.min(next[idx].qty + qty, 9) };
          return next;
        }
        return [...prev, { slug, size, color, qty }];
      });
    },
    []
  );

  const setQty = useCallback(
    (slug: string, size: string, color: string, qty: number) => {
      setCart((prev) =>
        qty <= 0
          ? prev.filter((l) => lineKey(l) !== `${slug}__${size}__${color}`)
          : prev.map((l) =>
              lineKey(l) === `${slug}__${size}__${color}`
                ? { ...l, qty: Math.min(qty, 9) }
                : l
            )
      );
    },
    []
  );

  const removeLine = useCallback((slug: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter((l) => lineKey(l) !== `${slug}__${size}__${color}`)
    );
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const toggleWishlist = useCallback((slug: string) => {
    setWishlist((prev) =>
      prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug]
    );
  }, []);

  const cartDetailed = useMemo(
    () =>
      cart
        .map((l) => ({ ...l, product: getProduct(l.slug)! }))
        .filter((l) => Boolean(l.product)),
    [cart]
  );

  const value: StoreValue = {
    cart,
    wishlist,
    ready,
    cartCount: cart.reduce((n, l) => n + l.qty, 0),
    cartSubtotal: cartDetailed.reduce((n, l) => n + l.product.price * l.qty, 0),
    addToCart,
    setQty,
    removeLine,
    clearCart,
    toggleWishlist,
    inWishlist: (slug) => wishlist.includes(slug),
    cartDetailed,
  };

  return <StoreCtx.Provider value={value}>{children}</StoreCtx.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreCtx);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
