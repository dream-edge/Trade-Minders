'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Link from 'next/link';

export function HeroSection() {
    const heroRef = useRef<HTMLDivElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const textRef = useRef<HTMLParagraphElement>(null);
    const btnRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } });

        tl.fromTo(titleRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, delay: 0.5 }
        )
            .fromTo(textRef.current,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1 },
                "-=0.8"
            )
            .fromTo(btnRef.current,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1 },
                "-=0.8"
            );
    }, []);

    return (
        <section ref={heroRef} className="relative min-h-[100vh] flex items-center bg-black overflow-hidden pt-20">
            <div className="container">
                <div className="max-w-4xl">
                    <div className="mb-6">
                        <span className="label text-[#c9a962]">Estate 2024 Collection</span>
                    </div>

                    <h1 ref={titleRef} className="text-5xl md:text-8xl lg:text-9xl font-light mb-8 leading-[1]">
                        The Art of <br />
                        <span className="italic">Minimal</span> Living
                    </h1>

                    <p ref={textRef} className="text-lg md:text-xl text-white/40 max-w-2xl mb-12 font-light leading-relaxed">
                        Curating premium lifestyle essentials with a focus on form, function, and enduring quality.
                    </p>

                    <div ref={btnRef} className="flex flex-wrap gap-6">
                        <Link href="/products" className="btn-minimal btn-primary">
                            Shop Collections
                        </Link>
                        <Link href="/products?category=furniture" className="btn-minimal">
                            Explore Furniture
                        </Link>
                    </div>
                </div>
            </div>

            {/* Subtle background element */}
            <div className="absolute right-[-10%] bottom-[-10%] w-[60%] aspect-square bg-[#c9a962]/5 rounded-full blur-[120px] pointer-events-none" />
        </section>
    );
}
