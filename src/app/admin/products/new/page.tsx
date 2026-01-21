import { getCategories } from '@/lib/supabase/queries';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProductForm } from '@/components/admin/ProductForm';

export default async function NewProductPage() {
    const categories = await getCategories();

    return (
        <AdminLayout>
            <div className="space-y-12">
                <div>
                    <span className="text-[10px] text-[#c9a962] uppercase tracking-[0.4em] mb-3 block">Catalog Management</span>
                    <h2 className="text-3xl font-light uppercase tracking-tight">New Product</h2>
                </div>

                <div className="pt-8">
                    <ProductForm categories={categories} />
                </div>
            </div>
        </AdminLayout>
    );
}
