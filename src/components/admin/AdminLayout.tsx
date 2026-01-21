'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const sidebarLinks = [
    {
        href: '/admin', label: 'Overview', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <rect x="3" y="3" width="7" height="7" />
                <rect x="14" y="3" width="7" height="7" />
                <rect x="14" y="14" width="7" height="7" />
                <rect x="3" y="14" width="7" height="7" />
            </svg>
        )
    },
    {
        href: '/admin/products', label: 'Products', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
            </svg>
        )
    },
    {
        href: '/admin/orders', label: 'Orders', icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
        )
    },
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();

    return (
        <div className="min-h-screen bg-black text-white selection:bg-[#c9a962] selection:text-black">
            {/* Top Navigation Bar */}
            <header className="h-16 border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50 flex items-center justify-between px-6 lg:px-12">
                {/* Logo & Brand */}
                <div className="flex items-center gap-8">
                    <Link href="/admin" className="hover:opacity-80 transition-opacity">
                        <h2 className="text-sm font-light uppercase tracking-[0.3em]">
                            <span className="text-[#c9a962]">TM</span> Admin
                        </h2>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-1">
                        {sidebarLinks.map((link) => {
                            const isActive = pathname === link.href;
                            return (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative px-4 py-2 text-[10px] uppercase tracking-widest transition-all duration-300 rounded-lg group ${isActive ? 'text-white' : 'text-white/40 hover:text-white'
                                        }`}
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        {link.icon}
                                        {link.label}
                                    </span>
                                    {isActive && (
                                        <span className="absolute inset-0 bg-white/5 rounded-lg border border-white/5" />
                                    )}
                                </Link>
                            );
                        })}
                    </nav>
                </div>

                {/* Right Actions */}
                <div className="flex items-center gap-6">
                    <Link
                        href="/"
                        className="hidden md:flex items-center gap-2 text-[10px] uppercase tracking-widest text-[#c9a962]/60 hover:text-[#c9a962] transition-colors"
                    >
                        <span>Back to Store</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                        </svg>
                    </Link>

                    <div className="w-8 h-8 rounded-full bg-[#c9a962] text-black flex items-center justify-center font-bold text-xs shadow-[0_0_15px_rgba(201,169,98,0.3)]">
                        AD
                    </div>
                </div>
            </header>

            {/* Mobile Nav (visible on small screens) */}
            <div className="md:hidden border-b border-white/5 bg-black/50 backdrop-blur-sm overflow-x-auto">
                <nav className="flex items-center px-6 py-3 gap-4 min-w-max">
                    {sidebarLinks.map((link) => {
                        const isActive = pathname === link.href;
                        return (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={`text-[10px] uppercase tracking-widest whitespace-nowrap px-3 py-1.5 rounded-md transition-colors ${isActive ? 'bg-white/10 text-white' : 'text-white/40'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        );
                    })}
                </nav>
            </div>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto p-6 lg:p-12">
                {children}
            </main>
        </div>
    );
}
