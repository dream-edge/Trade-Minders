'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { useCartStore } from '@/lib/stores/cartStore';

export function CartDrawer() {
    const { items, removeItem, updateQuantity, isOpen, closeCart, getSubtotal } = useCartStore();
    const drawerRef = useRef<HTMLDivElement>(null);
    const backdropRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (isOpen) {
            gsap.to(backdropRef.current, { opacity: 1, duration: 0.4, ease: 'power2.out' });
            gsap.to(drawerRef.current, { x: 0, duration: 0.6, ease: 'power3.out' });
        } else {
            gsap.to(backdropRef.current, { opacity: 0, duration: 0.4, ease: 'power2.in' });
            gsap.to(drawerRef.current, { x: '100%', duration: 0.6, ease: 'power3.in' });
        }
    }, [isOpen]);

    const subtotal = getSubtotal();
    const shipping = subtotal > 50 ? 0 : 5.99;
    const total = subtotal + shipping;

    if (!isOpen && !drawerRef.current) return null;

    return (
        <div className={`fixed inset-0 z-[100] ${!isOpen ? 'pointer-events-none' : ''}`}>
            {/* Backdrop */}
            <div
                ref={backdropRef}
                onClick={closeCart}
                className="absolute inset-0 bg-black/80 opacity-0 transition-none"
            />

            {/* Drawer */}
            <div
                ref={drawerRef}
                className="absolute top-0 right-0 h-full w-full max-w-md bg-black border-l border-white/5 shadow-2xl flex flex-col translate-x-full"
            >
                {/* Header */}
                <div className="p-8 border-b border-white/5 flex items-center justify-between">
                    <div>
                        <span className="label text-[#c9a962]">Your Selection</span>
                        <h2 className="text-xl font-light uppercase tracking-widest mt-1">Cart ({items.length})</h2>
                    </div>
                    <button onClick={closeCart} className="text-white/40 hover:text-white transition-colors uppercase text-[10px] tracking-widest">
                        Close
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                    {items.length === 0 ? (
                        <div className="h-full flex flex-col items-center justify-center text-center">
                            <p className="text-white/20 uppercase tracking-[0.2em] text-sm">Your cart is empty.</p>
                            <button onClick={closeCart} className="mt-8 btn-minimal">Start Shopping</button>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div key={item.product.id} className="flex gap-6">
                                <div className="relative w-20 aspect-[3/4] bg-[#0a0a0a] shrink-0">
                                    {item.product.images?.[0] && (
                                        <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover grayscale" />
                                    )}
                                </div>
                                <div className="flex-1 flex flex-col justify-between py-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h3 className="text-sm font-light uppercase tracking-wider">{item.product.name}</h3>
                                            <p className="text-[11px] text-white/40 uppercase tracking-widest mt-1">£{item.product.price.toFixed(2)}</p>
                                        </div>
                                        <button onClick={() => removeItem(item.product.id)} className="text-[10px] text-white/20 hover:text-white uppercase tracking-widest">Remove</button>
                                    </div>
                                    <div className="flex items-center gap-4 mt-4">
                                        <button onClick={() => updateQuantity(item.product.id, Math.max(1, item.quantity - 1))} className="text-white/20 hover:text-white">-</button>
                                        <span className="text-xs font-light">{item.quantity}</span>
                                        <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="text-white/20 hover:text-white">+</button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="p-8 border-t border-white/5 space-y-6">
                        <div className="space-y-2">
                            <div className="flex justify-between text-[11px] uppercase tracking-widest text-white/40">
                                <span>Subtotal</span>
                                <span>£{subtotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-sm font-light uppercase tracking-widest pt-2 border-t border-white/5">
                                <span>Total</span>
                                <span className="text-[#c9a962]">£{total.toFixed(2)}</span>
                            </div>
                        </div>
                        <Link href="/checkout" onClick={closeCart} className="block w-full text-center btn-minimal btn-primary py-5">
                            Proceed to Checkout
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
}
