'use client';

import { Product } from '@/types';
import { adminDeleteProduct } from '@/lib/actions/admin';
import Link from 'next/link';
import Image from 'next/image';
import toast from 'react-hot-toast';
import { useRouter } from 'next/navigation';

interface ProductTableProps {
    products: Product[];
}

export function ProductTable({ products }: ProductTableProps) {
    const router = useRouter();

    const handleDelete = async (id: string, name: string) => {
        if (!confirm(`Are you sure you want to delete "${name}"?`)) return;

        const result = await adminDeleteProduct(id);
        if (result.success) {
            toast.success('Product deleted successfully');
            router.refresh();
        } else {
            toast.error(result.error || 'Failed to delete product');
        }
    };

    return (
        <div className="w-full overflow-x-auto bg-black border border-white/5">
            <table className="w-full text-left border-collapse">
                <thead>
                    <tr className="border-b border-white/5 bg-white/[0.02]">
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-[#c9a962]">Product</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-[#c9a962]">Category</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-[#c9a962]">Price</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-[#c9a962]">Stock</th>
                        <th className="px-6 py-4 text-[10px] uppercase tracking-widest text-[#c9a962]">Actions</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                    {products.map((product) => (
                        <tr key={product.id} className="hover:bg-white/[0.01] transition-colors">
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <div className="relative w-12 h-12 bg-white/5 border border-white/10 overflow-hidden">
                                        {product.images?.[0] && (
                                            <Image
                                                src={product.images[0]}
                                                alt=""
                                                fill
                                                className="object-cover grayscale"
                                            />
                                        )}
                                    </div>
                                    <div>
                                        <p className="text-[12px] text-white uppercase tracking-wider font-light">{product.name}</p>
                                        <p className="text-[10px] text-white/20 font-mono truncate max-w-[150px]">{product.slug}</p>
                                    </div>
                                </div>
                            </td>
                            <td className="px-6 py-4 text-[11px] text-white/40 uppercase tracking-widest">
                                {product.category?.name || 'Uncategorized'}
                            </td>
                            <td className="px-6 py-4 text-[11px] text-white font-mono">
                                £{product.price.toFixed(2)}
                            </td>
                            <td className="px-6 py-4">
                                <span className={`text-[10px] px-2 py-1 uppercase tracking-widest border ${product.stock > 10
                                    ? 'border-green-500/20 text-green-500'
                                    : product.stock > 0
                                        ? 'border-yellow-500/20 text-yellow-500'
                                        : 'border-red-500/20 text-red-500'
                                    }`}>
                                    {product.stock} in stock
                                </span>
                            </td>
                            <td className="px-6 py-4">
                                <div className="flex items-center gap-4">
                                    <Link
                                        href={`/admin/products/${product.id}/edit`}
                                        className="text-[10px] uppercase tracking-widest text-white/40 hover:text-[#c9a962] transition-colors"
                                    >
                                        Edit
                                    </Link>
                                    <button
                                        onClick={() => handleDelete(product.id, product.name)}
                                        className="text-[10px] uppercase tracking-widest text-white/40 hover:text-red-500 transition-colors"
                                    >
                                        Delete
                                    </button>
                                </div>
                            </td>
                        </tr>
                    ))}
                    {products.length === 0 && (
                        <tr>
                            <td colSpan={5} className="px-6 py-20 text-center">
                                <p className="text-[11px] text-white/20 uppercase tracking-[0.3em]">No products found in catalog.</p>
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
