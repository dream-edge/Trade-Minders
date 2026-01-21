'use client';

import Link from 'next/link';

const footerLinks = {
    shop: [
        { name: 'Collections', href: '/products' },
        { name: 'Clothing', href: '/products?category=clothing' },
        { name: 'Jewelry', href: '/products?category=jewelry' },
        { name: 'Furniture', href: '/products?category=furniture' },
    ],
    company: [
        { name: 'About', href: '/about' },
        { name: 'Careers', href: '/careers' },
        { name: 'Press', href: '/press' },
    ],
    legal: [
        { name: 'Privacy', href: '/privacy' },
        { name: 'Terms', href: '/terms' },
    ],
};

export function Footer() {
    return (
        <footer className="section-py bg-black border-t border-white/5">
            <div className="container">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 mb-20">
                    <div className="col-span-2 space-y-8">
                        <Link href="/">
                            <h2 className="text-xl font-light tracking-widest uppercase">
                                <span className="text-[#c9a962]">Trade</span>
                                <span className="text-white">Minders</span>
                            </h2>
                        </Link>
                        <p className="text-white/40 text-[11px] leading-relaxed uppercase tracking-widest max-w-xs">
                            Premium retail destination for curated lifestyle essentials.
                        </p>
                    </div>

                    <div className="space-y-6">
                        <span className="label text-[#c9a962]">Shop</span>
                        <ul className="space-y-3 flex flex-col">
                            {footerLinks.shop.map((link) => (
                                <Link key={link.name} href={link.href} className="text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
                                    {link.name}
                                </Link>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <span className="label text-[#c9a962]">Company</span>
                        <ul className="space-y-3 flex flex-col">
                            {footerLinks.company.map((link) => (
                                <Link key={link.name} href={link.href} className="text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
                                    {link.name}
                                </Link>
                            ))}
                        </ul>
                    </div>

                    <div className="space-y-6">
                        <span className="label text-[#c9a962]">Legal</span>
                        <ul className="space-y-3 flex flex-col">
                            {footerLinks.legal.map((link) => (
                                <Link key={link.name} href={link.href} className="text-[11px] uppercase tracking-[0.2em] text-white/40 hover:text-white transition-colors">
                                    {link.name}
                                </Link>
                            ))}
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-center gap-6 pt-12 border-t border-white/5">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-white/20">
                        © 2026 Trade Minders Ltd. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <a href="#" className="text-[10px] uppercase tracking-[0.3em] text-white/20 hover:text-[#c9a962] transition-colors">Instagram</a>
                        <a href="#" className="text-[10px] uppercase tracking-[0.3em] text-white/20 hover:text-[#c9a962] transition-colors">Twitter</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
