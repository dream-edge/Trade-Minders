import { getProducts } from '@/lib/supabase/queries';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProductTable } from '@/components/admin/ProductTable';
import Link from 'next/link';

export default async function AdminProductsPage() {
    const { products } = await getProducts({ limit: 1000 });

    return (
        <AdminLayout>
            <div className="space-y-12">
                <div className="flex justify-between items-end pb-8 border-b border-white/5">
                    <div>
                        <span className="text-[10px] text-[#c9a962] uppercase tracking-[0.4em] mb-3 block">Catalog Management</span>
                        <h2 className="text-3xl font-light uppercase tracking-tight">Products</h2>
                    </div>
                    <Link
                        href="/admin/products/new"
                        className="btn-minimal btn-primary py-3 text-[10px] tracking-widest"
                    >
                        Add New Product
                    </Link>
                </div>

                <div className="pt-4">
                    <ProductTable products={products} />
                </div>
            </div>
        </AdminLayout>
    );
}
