'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ProductCard } from '@/components/product/ProductCard';

gsap.registerPlugin(ScrollTrigger);

// Sample data for development
const trendingProducts = [
    {
        id: '1',
        name: 'Luxury Gold Watch',
        slug: 'luxury-gold-watch',
        description: 'Elegant timepiece with 18k gold finish',
        price: 299.99,
        compareAtPrice: 399.99,
        categoryId: 'watches',
        images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop'],
        stock: 15,
        category: { id: '1', name: 'Watches', slug: 'watches' }
    },
    {
        id: '2',
        name: 'Designer Leather Bag',
        slug: 'designer-leather-bag',
        description: 'Premium Italian leather handbag',
        price: 189.99,
        compareAtPrice: null,
        categoryId: 'clothing',
        images: ['https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=400&h=400&fit=crop'],
        stock: 8,
        category: { id: '2', name: 'Clothing', slug: 'clothing' }
    },
    {
        id: '3',
        name: 'Crystal Necklace',
        slug: 'crystal-pendant-necklace',
        description: 'Stunning Swarovski crystal pendant',
        price: 79.99,
        compareAtPrice: 129.99,
        categoryId: 'jewelry',
        images: ['https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&h=400&fit=crop'],
        stock: 25,
        category: { id: '3', name: 'Jewelry', slug: 'jewelry' }
    },
    {
        id: '4',
        name: 'Velvet Accent Chair',
        slug: 'velvet-accent-chair',
        description: 'Luxurious velvet accent chair',
        price: 349.99,
        compareAtPrice: null,
        categoryId: 'furniture',
        images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=400&fit=crop'],
        stock: 5,
        category: { id: '4', name: 'Furniture', slug: 'furniture' }
    },
];

export function TrendingProducts() {
    const sectionRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.trending-item', {
                scrollTrigger: {
                    trigger: sectionRef.current,
                    start: 'top 80%',
                },
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: 'power2.out'
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    return (
        <section ref={sectionRef} className="section-py bg-black border-t border-white/5">
            <div className="container">
                <div className="mb-20">
                    <span className="label text-[#c9a962] mb-4 block">Seasonal Picks</span>
                    <h2 className="text-4xl md:text-5xl font-light uppercase tracking-tight">Trending Now</h2>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
                    {trendingProducts.map((product) => (
                        <div key={product.id} className="trending-item">
                            <ProductCard product={product as any} />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
