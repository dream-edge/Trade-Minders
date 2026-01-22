'use client';

import { useState, useEffect } from 'react';
import { Product, Category } from '@/types';
import { adminCreateProduct, adminUpdateProduct } from '@/lib/actions/admin';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import Image from 'next/image';

interface ProductFormProps {
    initialData?: Product;
    categories: Category[];
    isEditing?: boolean;
}

export function ProductForm({ initialData, categories, isEditing = false }: ProductFormProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    // Parse initial images correctly
    const initialImage = Array.isArray(initialData?.images)
        ? initialData.images[0]
        : (typeof initialData?.images === 'string' ? initialData.images : '');

    const [formData, setFormData] = useState({
        name: initialData?.name || '',
        slug: initialData?.slug || '',
        description: initialData?.description || '',
        price: initialData?.price || 0,
        sale_price: initialData?.sale_price || undefined,
        categoryId: initialData?.categoryId || (categories[0]?.id || ''),
        stock: initialData?.stock || 0,
        featured: initialData?.featured || false,
        image: initialImage || '',
    });

    const [imagePreview, setImagePreview] = useState<string | null>(initialImage || null);

    // Update preview when URL changes
    useEffect(() => {
        if (formData.image) {
            setImagePreview(formData.image);
        } else {
            setImagePreview(null);
        }
    }, [formData.image]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        const dataToSubmit = {
            ...formData,
            images: [formData.image], // Wrap in array for Supabase
            price: Number(formData.price),
            stock: Number(formData.stock),
            sale_price: formData.sale_price ? Number(formData.sale_price) : undefined,
        };

        try {
            if (isEditing && initialData?.id) {
                const result = await adminUpdateProduct(initialData.id, dataToSubmit);
                if (result.success) {
                    toast.success('Product updated successfully');
                    router.push('/admin/products');
                    router.refresh();
                } else {
                    toast.error(result.error || 'Failed to update product');
                }
            } else {
                const result = await adminCreateProduct(dataToSubmit);
                if (result.success) {
                    toast.success('Product created successfully');
                    router.push('/admin/products');
                    router.refresh();
                } else {
                    toast.error(result.error || 'Failed to create product');
                }
            }
        } catch (error) {
            console.error('Submit error:', error);
            toast.error('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Main Details */}
                <div className="lg:col-span-2 space-y-6">
                    {/* General Info Card */}
                    <div className="bg-[#111] border border-white/5 rounded-2xl p-8 shadow-sm">
                        <h3 className="text-lg font-medium text-white mb-6">General Information</h3>
                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Product Name</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a962] focus:ring-1 focus:ring-[#c9a962] transition-colors"
                                    placeholder="e.g. Minimalist Gold Watch"
                                    required
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Slug</label>
                                <input
                                    type="text"
                                    value={formData.slug}
                                    onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a962] focus:ring-1 focus:ring-[#c9a962] transition-colors"
                                    placeholder="e.g. minimalist-gold-watch"
                                    required
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>

                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Description</label>
                                <textarea
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    rows={5}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-[#c9a962] focus:ring-1 focus:ring-[#c9a962] transition-colors resize-none"
                                    placeholder="Detailed product description..."
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Pricing & Stock Card */}
                    <div className="bg-[#111] border border-white/5 rounded-2xl p-8 shadow-sm">
                        <h3 className="text-lg font-medium text-white mb-6">Pricing & Inventory</h3>
                        <div className="grid grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Base Price (£)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.price}
                                    onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) || 0 })}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#c9a962] transition-colors"
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Sale Price (£)</label>
                                <input
                                    type="number"
                                    step="0.01"
                                    value={formData.sale_price || ''}
                                    onChange={(e) => setFormData({ ...formData, sale_price: e.target.value ? parseFloat(e.target.value) : undefined })}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#c9a962] transition-colors"
                                    placeholder="Optional"
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Stock Level</label>
                                <input
                                    type="number"
                                    value={formData.stock}
                                    onChange={(e) => setFormData({ ...formData, stock: parseInt(e.target.value) || 0 })}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#c9a962] transition-colors"
                                    style={{ colorScheme: 'dark' }}
                                />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Category</label>
                                <select
                                    value={formData.categoryId}
                                    onChange={(e) => setFormData({ ...formData, categoryId: e.target.value })}
                                    className="w-full bg-[#1a1a1a] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#c9a962] transition-colors"
                                    style={{ colorScheme: 'dark' }}
                                >
                                    {categories.map((cat) => (
                                        <option key={cat.id} value={cat.id} className="bg-black text-white">
                                            {cat.name}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Column - Media & Settings */}
                <div className="space-y-6">
                    {/* Media Card */}
                    <div className="bg-[#111] border border-white/5 rounded-2xl p-8 shadow-sm">
                        <h3 className="text-lg font-medium text-white mb-6">Product Image</h3>
                        <div className="space-y-4">
                            <div className={`aspect-square relative rounded-xl overflow-hidden border-2 border-dashed ${imagePreview ? 'border-transparent' : 'border-white/20 bg-white/5'} flex items-center justify-center group`}>
                                {imagePreview ? (
                                    <>
                                        <Image
                                            src={imagePreview}
                                            alt="Preview"
                                            fill
                                            className="object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                            <span className="text-white text-sm font-medium">Preview</span>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center p-4">
                                        <svg className="w-8 h-8 text-white/20 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                                        <span className="text-white/40 text-xs text-center block">No image selected</span>
                                    </div>
                                )}
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Upload Image</label>
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                                const reader = new FileReader();
                                                reader.onloadend = () => {
                                                    const base64String = reader.result as string;
                                                    setImagePreview(base64String);
                                                    setFormData({ ...formData, image: base64String });
                                                };
                                                reader.readAsDataURL(file);
                                            }
                                        }}
                                        className="w-full text-xs text-white file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-[#c9a962] file:text-black hover:file:bg-[#d4b775] transition-colors bg-white/5 rounded-lg border border-white/10"
                                    />
                                    <p className="text-[10px] text-white/30 mt-2">
                                        Select an image from your device.
                                    </p>
                                </div>

                                <div className="relative">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center text-xs uppercase">
                                        <span className="bg-[#111] px-2 text-white/30">Or use URL</span>
                                    </div>
                                </div>

                                <div>
                                    <label className="block text-xs uppercase tracking-wider text-white/50 mb-2">Image URL</label>
                                    <input
                                        type="url"
                                        value={formData.image.startsWith('data:') ? '' : formData.image}
                                        onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                        className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-xs text-white placeholder-white/20 focus:outline-none focus:border-[#c9a962] transition-colors"
                                        placeholder="https://"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Settings Card */}
                    <div className="bg-[#111] border border-white/5 rounded-2xl p-8 shadow-sm">
                        <label className="flex items-center gap-4 cursor-pointer group">
                            <div className={`w-12 h-6 rounded-full p-1 transition-colors ${formData.featured ? 'bg-[#c9a962]' : 'bg-white/10'}`}>
                                <div className={`w-4 h-4 rounded-full bg-white shadow-sm transition-transform ${formData.featured ? 'translate-x-6' : 'translate-x-0'}`} />
                            </div>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={formData.featured}
                                onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                            />
                            <span className="text-white text-sm group-hover:text-white/90 transition-colors">Featured Product</span>
                        </label>
                    </div>

                    {/* Actions */}
                    <div className="flex gap-4 pt-4">
                        <button
                            type="button"
                            onClick={() => router.back()}
                            disabled={loading}
                            className="flex-1 px-6 py-4 rounded-xl border border-white/10 text-white text-sm hover:bg-white/5 transition-colors disabled:opacity-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading}
                            className="flex-1 px-6 py-4 rounded-xl bg-[#c9a962] text-black text-sm font-medium hover:bg-[#d4b775] transition-colors disabled:opacity-50"
                        >
                            {loading ? 'Saving...' : (isEditing ? 'Save Changes' : 'Create Product')}
                        </button>
                    </div>
                </div>
            </div>
        </form>
    );
}
