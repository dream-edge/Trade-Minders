'use client';

import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useCartStore } from '@/lib/stores/cartStore';

const navLinks = [
    { href: '/products', label: 'Shop' },
    { href: '/products?category=clothing', label: 'Clothing' },
    { href: '/products?category=jewelry', label: 'Jewelry' },
    { href: '/products?category=furniture', label: 'Furniture' },
];

export function Header() {
    const headerRef = useRef<HTMLElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);
    const { openCart, getItemCount } = useCartStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            const scrolled = window.scrollY > 20;
            if (scrolled !== isScrolled) {
                setIsScrolled(scrolled);
                gsap.to(headerRef.current, {
                    backgroundColor: scrolled ? 'rgba(0, 0, 0, 0.9)' : 'transparent',
                    backdropFilter: scrolled ? 'blur(10px)' : 'blur(0px)',
                    borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid transparent',
                    height: scrolled ? '70px' : '90px',
                    duration: 0.4,
                    ease: 'power2.out'
                });
            }
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isScrolled]);

    const itemCount = mounted ? getItemCount() : 0;

    return (
        <header
            ref={headerRef}
            className="fixed top-0 left-0 right-0 z-50 flex items-center transition-none px-6 lg:px-12 h-[90px]"
        >
            <div className="w-full flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="group">
                    <h1 className="text-lg font-light tracking-widest uppercase">
                        <span className="text-[#c9a962]">Trade</span>
                        <span className="text-white">Minders</span>
                    </h1>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.href}
                            href={link.href}
                            className="text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors duration-300"
                        >
                            {link.label}
                        </Link>
                    ))}
                </nav>

                {/* Actions */}
                <div className="flex items-center gap-6">
                    <Link href="/login" className="text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors">
                        Account
                    </Link>
                    <button
                        onClick={openCart}
                        className="relative text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors"
                    >
                        Cart ({itemCount})
                    </button>
                    {/* Mobile Menu Icon Simple */}
                    <button className="md:hidden flex flex-col gap-1.5 w-5">
                        <span className="w-full h-[1px] bg-white"></span>
                        <span className="w-full h-[1px] bg-white"></span>
                    </button>
                </div>
            </div>
        </header>
    );
}
