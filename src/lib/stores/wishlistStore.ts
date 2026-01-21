import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, WishlistItem } from '@/types';

interface WishlistState {
    items: WishlistItem[];

    // Actions
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    toggleItem: (product: Product) => void;
    clearWishlist: () => void;

    // Queries
    isInWishlist: (productId: string) => boolean;
    getItemCount: () => number;
}

export const useWishlistStore = create<WishlistState>()(
    persist(
        (set, get) => ({
            items: [],

            addItem: (product) => {
                set((state) => {
                    // Check if already in wishlist
                    if (state.items.some((item) => item.productId === product.id)) {
                        return state;
                    }

                    const newItem: WishlistItem = {
                        id: `wishlist-${product.id}`,
                        userId: '', // Will be set when user is authenticated
                        productId: product.id,
                        product,
                        createdAt: new Date().toISOString(),
                    };

                    return { items: [...state.items, newItem] };
                });
            },

            removeItem: (productId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.productId !== productId),
                }));
            },

            toggleItem: (product) => {
                const isInWishlist = get().isInWishlist(product.id);
                if (isInWishlist) {
                    get().removeItem(product.id);
                } else {
                    get().addItem(product);
                }
            },

            clearWishlist: () => {
                set({ items: [] });
            },

            isInWishlist: (productId) => {
                return get().items.some((item) => item.productId === productId);
            },

            getItemCount: () => {
                return get().items.length;
            },
        }),
        {
            name: 'trade-minders-wishlist',
        }
    )
);
