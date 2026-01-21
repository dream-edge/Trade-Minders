'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ClientProductsReveal({ children }: { children: React.ReactNode }) {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!containerRef.current) return;

        const items = containerRef.current.querySelectorAll('.group'); // Product cards have "group" class

        gsap.fromTo(items,
            { y: 30, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power2.out',
                clearProps: 'all'
            }
        );
    }, []);

    return <div ref={containerRef}>{children}</div>;
}
