'use server';

import { createAdminClient } from '@/lib/supabase/server';
import { Product } from '@/types';
import { revalidatePath } from 'next/cache';

export async function adminCreateProduct(productData: Partial<Product>) {
    const supabase = await createAdminClient();

    const { data, error } = await supabase
        .from('products')
        .insert([{
            name: productData.name,
            slug: productData.slug,
            description: productData.description,
            price: productData.price,
            sale_price: productData.sale_price,
            category_id: productData.categoryId,
            images: productData.images,
            stock: productData.stock,
            featured: productData.featured || false,
            rating: 0,
            review_count: 0
        }])
        .select()
        .single();

    if (error) {
        console.error('Error creating product:', error);
        return { success: false, error: error.message };
    }

    revalidatePath('/admin/products');
    revalidatePath('/products');
    return { success: true, data: data as Product };
}

export async function adminUpdateProduct(id: string, updates: Partial<Product>) {
    const supabase = await createAdminClient();

    const { data, error } = await supabase
        .from('products')
        .update({
            name: updates.name,
            slug: updates.slug,
            description: updates.description,
            price: updates.price,
            sale_price: updates.sale_price,
            category_id: updates.categoryId,
            images: updates.images,
            stock: updates.stock,
            featured: updates.featured
        })
        .eq('id', id)
        .select()
        .single();

    if (error) {
        console.error('Error updating product:', error);
        return { success: false, error: error.message };
    }

    revalidatePath('/admin/products');
    revalidatePath(`/products/${updates.slug}`);
    revalidatePath('/products');
    return { success: true, data: data as Product };
}

export async function adminDeleteProduct(id: string) {
    const supabase = await createAdminClient();

    const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting product:', error);
        return { success: false, error: error.message };
    }

    revalidatePath('/admin/products');
    revalidatePath('/products');
    return { success: true };
}
