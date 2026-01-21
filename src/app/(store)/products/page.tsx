import { Suspense } from 'react';
import { getProducts, getCategories } from '@/lib/supabase/queries';
import { ProductCard } from '@/components/product/ProductCard';
import { ProductFilters, ProductSortBar } from '@/components/product/ProductFilters';
import ClientProductsReveal from '@/components/product/ClientProductsReveal';

export default async function ProductsPage({
    searchParams,
}: {
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
    const resolvedSearchParams = await searchParams;

    const { products } = await getProducts({
        category: resolvedSearchParams.category as string,
        sort: resolvedSearchParams.sort as string,
        minPrice: resolvedSearchParams.minPrice ? parseFloat(resolvedSearchParams.minPrice as string) : undefined,
        maxPrice: resolvedSearchParams.maxPrice ? parseFloat(resolvedSearchParams.maxPrice as string) : undefined,
    });

    const categories = await getCategories();
    const categoryName = resolvedSearchParams.category
        ? categories.find(c => c.slug === resolvedSearchParams.category)?.name
        : 'All Collections';

    return (
        <main className="min-h-screen bg-black pb-32" style={{ paddingTop: '220px' }}>
            <div className="container">
                {/* Minimal Header */}
                <div className="mb-24 lg:mb-32">
                    <div className="flex flex-col gap-4">
                        <span className="label text-[#c9a962] tracking-[0.3em]">
                            Collections Selection
                        </span>
                        <h1 className="text-5xl md:text-7xl lg:text-9xl font-light uppercase tracking-tighter leading-[0.85] py-2">
                            {categoryName}
                        </h1>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-20">
                    {/* Filters Sidebar */}
                    <aside className="w-full lg:w-48 shrink-0">
                        <Suspense>
                            <ProductFilters categories={categories} />
                        </Suspense>
                    </aside>

                    {/* Products Content */}
                    <div className="flex-1">
                        <div className="mb-12 flex justify-end border-b border-white/5 pb-6">
                            <Suspense>
                                <ProductSortBar />
                            </Suspense>
                        </div>

                        {products.length === 0 ? (
                            <div className="py-40 text-center border border-dashed border-white/10">
                                <p className="text-white/40 font-light uppercase tracking-widest text-sm">No items matching your criteria.</p>
                            </div>
                        ) : (
                            <ClientProductsReveal>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
                                    {products.map((product) => (
                                        <ProductCard key={product.id} product={product} />
                                    ))}
                                </div>
                            </ClientProductsReveal>
                        )}
                    </div>
                </div>
            </div>
        </main>
    );
}
