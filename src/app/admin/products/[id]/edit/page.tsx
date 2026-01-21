import { getProductById, getCategories } from '@/lib/supabase/queries';
import { AdminLayout } from '@/components/admin/AdminLayout';
import { ProductForm } from '@/components/admin/ProductForm';
import { notFound } from 'next/navigation';

interface EditProductPageProps {
    params: Promise<{ id: string }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
    const { id } = await params;
    const product = await getProductById(id);
    const categories = await getCategories();

    if (!product) {
        notFound();
    }

    return (
        <AdminLayout>
            <div className="space-y-12">
                <div>
                    <span className="text-[10px] text-[#c9a962] uppercase tracking-[0.4em] mb-3 block">Catalog Management</span>
                    <h2 className="text-3xl font-light uppercase tracking-tight">Edit Product</h2>
                    <p className="text-[10px] text-white/20 uppercase tracking-widest mt-2">{product.name}</p>
                </div>

                <div className="pt-8">
                    <ProductForm
                        initialData={product}
                        categories={categories}
                        isEditing={true}
                    />
                </div>
            </div>
        </AdminLayout>
    );
}
