'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import type { Category } from '@/types';

interface ProductFiltersProps {
    categories: Category[];
}

const priceRanges = [
    { value: '', label: 'All Prices' },
    { value: '0-50', label: 'Under £50' },
    { value: '50-100', label: '£50 - £100' },
    { value: '100-200', label: '£100 - £200' },
    { value: '200-500', label: '£200 - £500' },
    { value: '500-', label: '£500+' },
];

export function ProductFilters({ categories }: ProductFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentCategory = searchParams.get('category') || '';
    const currentPrice = searchParams.get('price') || '';

    const updateFilters = (key: string, value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        if (value) params.set(key, value);
        else params.delete(key);
        router.push(`/products?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="space-y-16">
            <div className="border-t border-white/5 pt-8">
                <span className="label text-[#c9a962] mb-8 block font-medium">Collections</span>
                <div className="space-y-4 flex flex-col">
                    <button
                        onClick={() => updateFilters('category', '')}
                        className={`text-xs uppercase tracking-widest text-left py-1 transition-all duration-300 ${!currentCategory ? 'text-[#c9a962] pl-2 border-l border-[#c9a962]' : 'text-white/40 hover:text-white hover:pl-1'}`}
                    >
                        Explore All
                    </button>
                    {categories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => updateFilters('category', category.slug)}
                            className={`text-xs uppercase tracking-widest text-left py-1 transition-all duration-300 ${currentCategory === category.slug ? 'text-[#c9a962] pl-2 border-l border-[#c9a962]' : 'text-white/40 hover:text-white hover:pl-1'}`}
                        >
                            {category.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="border-t border-white/5 pt-8">
                <span className="label text-[#c9a962] mb-8 block font-medium">Price Range</span>
                <div className="space-y-3 flex flex-col">
                    {priceRanges.map((range) => (
                        <button
                            key={range.value}
                            onClick={() => updateFilters('price', range.value)}
                            className={`text-sm text-left transition-colors ${currentPrice === range.value ? 'text-white' : 'text-white/40 hover:text-white'}`}
                        >
                            {range.label}
                        </button>
                    ))}
                </div>
            </div>
        </div >
    );
}

export function ProductSortBar() {
    const router = useRouter();
    const searchParams = useSearchParams();
    const currentSort = searchParams.get('sort') || 'featured';

    const updateSort = (value: string) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('sort', value);
        router.push(`/products?${params.toString()}`, { scroll: false });
    };

    return (
        <div className="flex items-center gap-6">
            <span className="label">Sort By:</span>
            <select
                value={currentSort}
                onChange={(e) => updateSort(e.target.value)}
                className="bg-transparent text-sm text-white focus:outline-none cursor-pointer uppercase tracking-widest"
            >
                <option value="featured" className="bg-black">Featured</option>
                <option value="newest" className="bg-black">Newest</option>
                <option value="price-asc" className="bg-black">Price: Low-High</option>
                <option value="price-desc" className="bg-black">Price: High-Low</option>
            </select>
        </div>
    );
}
