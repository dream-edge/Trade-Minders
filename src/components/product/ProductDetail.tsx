'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useCartStore } from '@/lib/stores/cartStore';
import { useWishlistStore } from '@/lib/stores/wishlistStore';
import type { Product } from '@/types';
import toast from 'react-hot-toast';

interface ProductDetailProps {
    product: Product;
}

export function ProductDetail({ product }: ProductDetailProps) {
    const [selectedImage, setSelectedImage] = useState(0);
    const [quantity, setQuantity] = useState(1);
    const { addItem, openCart } = useCartStore();
    const { toggleItem, isInWishlist } = useWishlistStore();
    const infoRef = useRef<HTMLDivElement>(null);
    const inWishlist = isInWishlist(product.id);

    useEffect(() => {
        gsap.fromTo(infoRef.current,
            { opacity: 0, x: 30 },
            { opacity: 1, x: 0, duration: 1, ease: 'power3.out' }
        );
    }, []);

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addItem(product);
        }
        toast.success(`${product.name} added to cart.`);
        openCart();
    };

    return (
        <section className="pt-64 pb-24 bg-black">
            <div className="container">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-32 items-start">
                    {/* Images */}
                    <div className="space-y-8">
                        <div className="relative aspect-[4/5] bg-[#0a0a0a] overflow-hidden">
                            {product.images?.[selectedImage] && (
                                <Image
                                    src={product.images[selectedImage]}
                                    alt={product.name}
                                    fill
                                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    priority
                                />
                            )}
                        </div>
                        {product.images && product.images.length > 1 && (
                            <div className="grid grid-cols-4 gap-4">
                                {product.images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={`relative aspect-[3/4] overflow-hidden bg-[#0a0a0a] border ${selectedImage === index ? 'border-[#c9a962]' : 'border-transparent'
                                            }`}
                                    >
                                        <Image src={image} alt="" fill className="object-cover grayscale" />
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Info */}
                    <div ref={infoRef} className="space-y-12">
                        <div>
                            <span className="label text-[#c9a962] block mb-6">Original Selection</span>
                            <h1 className="text-3xl md:text-5xl font-light uppercase tracking-tighter mb-4 leading-tight">{product.name}</h1>
                            <p className="text-xl font-light text-white/60">£{product.price.toFixed(2)}</p>
                        </div>

                        <div className="space-y-6">
                            <p className="text-sm text-white/40 leading-relaxed uppercase tracking-widest">
                                {product.description}
                            </p>
                        </div>

                        <div className="pt-12 border-t border-white/5 space-y-8">
                            <div className="flex items-center gap-12">
                                <div className="space-y-4">
                                    <span className="label">Quantity</span>
                                    <div className="flex items-center gap-6">
                                        <button onClick={() => setQuantity(q => Math.max(1, q - 1))} className="text-white/20 hover:text-white">-</button>
                                        <span className="text-sm w-4 text-center">{quantity}</span>
                                        <button onClick={() => setQuantity(q => Math.min(product.stock, q + 1))} className="text-white/20 hover:text-white">+</button>
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <span className="label">Status</span>
                                    <p className={`text-[11px] uppercase tracking-widest ${product.stock > 0 ? 'text-green-500' : 'text-red-500'}`}>
                                        {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col gap-6">
                                <button
                                    onClick={handleAddToCart}
                                    disabled={product.stock === 0}
                                    className="btn-minimal btn-primary py-4 text-xs tracking-[0.3em]"
                                >
                                    Add to Bag
                                </button>
                                <button
                                    onClick={() => toggleItem(product)}
                                    className="flex items-center justify-center gap-2 text-[10px] uppercase tracking-widest text-white/20 hover:text-[#c9a962] transition-colors"
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill={inWishlist ? 'currentColor' : 'none'} stroke="currentColor">
                                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                                    </svg>
                                    <span>{inWishlist ? 'In Wishlist' : 'Add to Wishlist'}</span>
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-8 pt-12 border-t border-white/5">
                            <div>
                                <span className="label text-[#c9a962] block mb-2">Shipping</span>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 leading-relaxed">Complimentary delivery on orders exceeding £500.</p>
                            </div>
                            <div>
                                <span className="label text-[#c9a962] block mb-2">Authenticity</span>
                                <p className="text-[10px] uppercase tracking-widest text-white/40 leading-relaxed">Every piece is verified by our in-house experts.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
