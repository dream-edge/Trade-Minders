'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/lib/stores/cartStore';
import { useWishlistStore } from '@/lib/stores/wishlistStore';
import type { Product } from '@/types';
import toast from 'react-hot-toast';

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    const { addItem, openCart } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const inWishlist = isInWishlist(product.id);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItem(product);
        toast.success(`${product.name} added to cart!`);
        openCart();
    };

    const handleToggleWishlist = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        toggleItem(product);
    };

    return (
        <div className="group">
            <Link href={`/products/${product.slug}`}>
                <div className="relative aspect-[3/4] bg-[#0a0a0a] overflow-hidden mb-6">
                    {product.images?.[0] && (
                        <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        />
                    )}

                    {/* Minimal Overlay */}
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    {/* Action Buttons */}
                    <div className="absolute bottom-6 left-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                        <button
                            onClick={handleAddToCart}
                            className="w-full bg-white text-black text-[11px] uppercase tracking-widest py-4 hover:bg-[#c9a962] transition-colors"
                        >
                            Quick Add
                        </button>
                    </div>

                    <button
                        onClick={handleToggleWishlist}
                        className="absolute top-6 right-6 p-2 text-white/40 hover:text-white transition-colors"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor">
                            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                    </button>
                </div>

                <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                        <h3 className="text-sm font-light uppercase tracking-wider">{product.name}</h3>
                        <p className="text-[11px] text-white/40 uppercase tracking-widest">
                            {product.category?.name || 'Collection'}
                        </p>
                    </div>
                    <span className="text-sm font-light">£{product.price.toFixed(2)}</span>
                </div>
            </Link>
        </div>
    );
}
