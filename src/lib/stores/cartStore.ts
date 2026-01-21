import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, Product } from '@/types';

interface CartState {
    items: CartItem[];
    isOpen: boolean;

    // Actions
    addItem: (product: Product, quantity?: number, variants?: Record<string, string>) => void;
    removeItem: (itemId: string) => void;
    updateQuantity: (itemId: string, quantity: number) => void;
    clearCart: () => void;
    toggleCart: () => void;
    openCart: () => void;
    closeCart: () => void;

    // Computed (as functions)
    getItemCount: () => number;
    getSubtotal: () => number;
    getShipping: () => number;
    getTotal: () => number;
}

export const useCartStore = create<CartState>()(
    persist(
        (set, get) => ({
            items: [],
            isOpen: false,

            addItem: (product, quantity = 1, variants) => {
                set((state) => {
                    // Check if item already exists with same variants
                    const existingIndex = state.items.findIndex(
                        (item) =>
                            item.productId === product.id &&
                            JSON.stringify(item.selectedVariants) === JSON.stringify(variants)
                    );

                    if (existingIndex > -1) {
                        // Update quantity of existing item
                        const newItems = [...state.items];
                        newItems[existingIndex] = {
                            ...newItems[existingIndex],
                            quantity: newItems[existingIndex].quantity + quantity,
                        };
                        return { items: newItems };
                    }

                    // Add new item
                    const newItem: CartItem = {
                        id: `${product.id}-${Date.now()}`,
                        productId: product.id,
                        product,
                        quantity,
                        selectedVariants: variants,
                    };

                    return { items: [...state.items, newItem] };
                });
            },

            removeItem: (itemId) => {
                set((state) => ({
                    items: state.items.filter((item) => item.id !== itemId),
                }));
            },

            updateQuantity: (itemId, quantity) => {
                if (quantity < 1) {
                    get().removeItem(itemId);
                    return;
                }

                set((state) => ({
                    items: state.items.map((item) =>
                        item.id === itemId ? { ...item, quantity } : item
                    ),
                }));
            },

            clearCart: () => {
                set({ items: [] });
            },

            toggleCart: () => {
                set((state) => ({ isOpen: !state.isOpen }));
            },

            openCart: () => {
                set({ isOpen: true });
            },

            closeCart: () => {
                set({ isOpen: false });
            },

            getItemCount: () => {
                return get().items.reduce((total, item) => total + item.quantity, 0);
            },

            getSubtotal: () => {
                return get().items.reduce(
                    (total, item) => total + item.product.price * item.quantity,
                    0
                );
            },

            getShipping: () => {
                // Free shipping over £50
                const subtotal = get().getSubtotal();
                return subtotal >= 50 ? 0 : 4.99;
            },

            getTotal: () => {
                return get().getSubtotal() + get().getShipping();
            },
        }),
        {
            name: 'trade-minders-cart',
            partialize: (state) => ({ items: state.items }),
        }
    )
);
