import { getProducts, getCategories } from '@/lib/supabase/queries';
import { AdminLayout } from '@/components/admin/AdminLayout';
import Link from 'next/link';

export default async function AdminDashboard() {
    const { products, count } = await getProducts({ limit: 1000 });
    const categories = await getCategories();

    const lowStockCount = products.filter(p => p.stock > 0 && p.stock < 5).length;
    const outOfStockCount = products.filter(p => p.stock === 0).length;

    const stats = [
        { label: 'Total Products', value: count, sub: `${categories.length} Categories` },
        { label: 'Low Stock', value: lowStockCount, sub: 'Items below 5 units' },
        { label: 'Out of Stock', value: outOfStockCount, sub: 'Needs immediate restock' },
        { label: 'Featured Items', value: products.filter(p => p.featured).length, sub: 'Visible on homepage' },
    ];

    return (
        <AdminLayout>
            <div className="space-y-12">
                <div className="flex justify-between items-end">
                    <div>
                        <span className="text-[10px] text-[#c9a962] uppercase tracking-[0.4em] mb-3 block">Management Portal</span>
                        <h2 className="text-3xl font-light uppercase tracking-tight">Overview</h2>
                    </div>
                    <div className="flex gap-4">
                        <Link
                            href="/admin/products/new"
                            className="btn-minimal btn-primary py-3 text-[10px] tracking-widest"
                        >
                            Add New Product
                        </Link>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {stats.map((stat, i) => (
                        <div key={i} className="p-8 border border-white/5 bg-white/[0.01] space-y-4">
                            <span className="text-[10px] text-white/40 uppercase tracking-widest block">{stat.label}</span>
                            <div className="flex items-baseline gap-2">
                                <span className="text-4xl font-light">{stat.value}</span>
                            </div>
                            <p className="text-[10px] text-white/10 uppercase tracking-wider">{stat.sub}</p>
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 pt-12">
                    <div className="space-y-8">
                        <h3 className="text-[11px] uppercase tracking-[0.3em] font-medium border-b border-white/5 pb-4">Recent Inventory Activity</h3>
                        <div className="space-y-4">
                            {products.slice(0, 5).map(product => (
                                <div key={product.id} className="flex items-center justify-between py-2 border-b border-white/[0.02]">
                                    <div className="flex flex-col">
                                        <span className="text-[11px] uppercase tracking-wider text-white/60">{product.name}</span>
                                        <span className="text-[9px] text-white/20 uppercase tracking-widest">{product.category?.name}</span>
                                    </div>
                                    <span className="text-[10px] text-white/40">£{product.price.toFixed(2)}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="p-12 border border-white/5 bg-white/[0.01] flex flex-col justify-center items-center text-center space-y-6">
                        <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#c9a962" strokeWidth="1" className="opacity-40">
                            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                        </svg>
                        <div className="space-y-2">
                            <h4 className="text-[11px] uppercase tracking-widest">System Status</h4>
                            <p className="text-[10px] text-white/20 uppercase leading-relaxed max-w-[200px]">
                                Your administrative connection to Supabase is active and synchronized.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
}
