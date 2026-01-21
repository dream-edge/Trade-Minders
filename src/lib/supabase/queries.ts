import { createClient } from '@/lib/supabase/server';
import type { Product, Category } from '@/types';

// Fetch all products with optional filters
export async function getProducts(options?: {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    sort?: string;
    search?: string;
    featured?: boolean;
    limit?: number;
    offset?: number;
}): Promise<{ products: Product[]; count: number }> {
    const supabase = await createClient();

    let query = supabase
        .from('products')
        .select('*, category:categories(*)', { count: 'exact' });

    // Apply filters
    if (options?.category) {
        const { data: cat } = await supabase
            .from('categories')
            .select('id')
            .eq('slug', options.category)
            .single();

        if (cat) {
            query = query.eq('category_id', cat.id);
        }
    }

    if (options?.minPrice) {
        query = query.gte('price', options.minPrice);
    }

    if (options?.maxPrice) {
        query = query.lte('price', options.maxPrice);
    }

    if (options?.search) {
        query = query.ilike('name', `%${options.search}%`);
    }

    if (options?.featured) {
        query = query.eq('featured', true);
    }

    // Apply sorting
    switch (options?.sort) {
        case 'price-asc':
            query = query.order('price', { ascending: true });
            break;
        case 'price-desc':
            query = query.order('price', { ascending: false });
            break;
        case 'rating':
            query = query.order('rating', { ascending: false });
            break;
        case 'newest':
            query = query.order('created_at', { ascending: false });
            break;
        default:
            query = query.order('featured', { ascending: false }).order('created_at', { ascending: false });
    }

    // Apply pagination
    if (options?.limit) {
        query = query.limit(options.limit);
    }

    if (options?.offset) {
        query = query.range(options.offset, options.offset + (options.limit || 12) - 1);
    }

    try {
        const { data, error, count } = await query;

        if (error) {
            console.error('Error fetching products:', error);
            throw error;
        }

        return {
            products: (data || []).map(mapProduct),
            count: count || 0,
        };
    } catch (error) {
        console.error('Supabase fetch failed, returning mock data:', error);

        // Mock Data Fallback
        const mockProducts: Product[] = [
            {
                id: '1',
                name: 'Chronograph Black Watch',
                description: 'A premium chronograph watch with a matte black finish and gold accents. Water-resistant up to 50m.',
                price: 299.99,
                sale_price: undefined,
                images: ['https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=1000&auto=format&fit=crop'],
                categoryId: '1',
                slug: 'chronograph-black-watch',
                stock: 15,
                featured: true,
                createdAt: new Date().toISOString(),
                rating: 4.8,
                reviewCount: 124
            },
            {
                id: '2',
                name: 'Leather Weekend Bag',
                description: 'Handcrafted from genuine full-grain leather. The perfect companion for short trips and weekend getaways.',
                price: 189.99,
                sale_price: 149.99,
                images: ['https://images.unsplash.com/photo-1547949003-9792a18a2601?q=80&w=1000&auto=format&fit=crop'],
                categoryId: '2',
                slug: 'leather-weekend-bag',
                stock: 8,
                featured: true,
                createdAt: new Date().toISOString(),
                rating: 4.9,
                reviewCount: 85
            },
            {
                id: '3',
                name: 'Crystal Pendant Necklace',
                description: 'A stunning crystal pendant suspended from a delicate 18k gold chain. Adds a touch of elegance to any outfit.',
                price: 79.99,
                sale_price: undefined,
                images: ['https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1000&auto=format&fit=crop'],
                categoryId: '3',
                slug: 'crystal-pendant-necklace',
                stock: 25,
                featured: false,
                createdAt: new Date().toISOString(),
                rating: 4.7,
                reviewCount: 42
            },
            {
                id: '4',
                name: 'Velvet Armchair',
                description: 'Luxurious velvet armchair with button tufting and solid wood legs. A statement piece for your living room.',
                price: 499.99,
                sale_price: 399.99,
                images: ['https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=1000&auto=format&fit=crop'],
                categoryId: '4',
                slug: 'velvet-armchair',
                stock: 3,
                featured: true,
                createdAt: new Date().toISOString(),
                rating: 4.9,
                reviewCount: 18
            },
            {
                id: '5',
                name: 'Modern Gold Lamp',
                description: 'Minimalist gold table lamp with a white linen shade. Perfect for bedside tables or desks.',
                price: 129.99,
                sale_price: undefined,
                images: ['https://images.unsplash.com/photo-1507473888900-52e1adad8ce3?q=80&w=1000&auto=format&fit=crop'],
                categoryId: '4',
                slug: 'modern-gold-lamp',
                stock: 12,
                featured: false,
                createdAt: new Date().toISOString(),
                rating: 4.6,
                reviewCount: 32
            },
            {
                id: '6',
                name: 'Silk Scarf',
                description: '100% pure silk scarf with a unique abstract print. Soft, lightweight, and versatile.',
                price: 45.00,
                sale_price: undefined,
                images: ['https://images.unsplash.com/photo-1584030373081-36a32ce867d3?q=80&w=1000&auto=format&fit=crop'],
                categoryId: '2',
                slug: 'silk-scarf',
                stock: 50,
                featured: false,
                createdAt: new Date().toISOString(),
                rating: 4.8,
                reviewCount: 156
            }
        ];

        return { products: mockProducts, count: mockProducts.length };
    }
}

// Helper to map DB result to Product type
function mapProduct(data: any): Product {
    return {
        ...data,
        categoryId: data.category_id,
        createdAt: data.created_at,
        reviewCount: data.review_count || 0,
        // Ensure images is an array
        images: Array.isArray(data.images) ? data.images : (typeof data.images === 'string' ? [data.images] : []),
        // Ensure numeric values
        price: Number(data.price),
        sale_price: data.sale_price ? Number(data.sale_price) : undefined,
        stock: Number(data.stock),
        rating: Number(data.rating || 0),
    };
}

// Fetch single product by slug
export async function getProductBySlug(slug: string): Promise<Product | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('slug', slug)
        .single();

    if (error) {
        console.error('Error fetching product:', error);
        return null;
    }

    return mapProduct(data);
}

// Fetch single product by ID
export async function getProductById(id: string): Promise<Product | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching product by ID:', error);
        return null;
    }

    return mapProduct(data);
}

// Fetch related products
export async function getRelatedProducts(productId: string, categoryId: string, limit = 4): Promise<Product[]> {
    const supabase = await createClient();

    // Note: ensure we query using the DB column 'category_id'
    const { data, error } = await supabase
        .from('products')
        .select('*, category:categories(*)')
        .eq('category_id', categoryId)
        .neq('id', productId)
        .limit(limit);

    if (error) {
        console.error('Error fetching related products:', error);
        return [];
    }

    return (data || []).map(mapProduct);
}

// Fetch all categories
export async function getCategories(): Promise<Category[]> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .order('name');

    if (error) {
        console.error('Error fetching categories:', error);
        return [];
    }

    return data as Category[];
}

// Fetch category by slug
export async function getCategoryBySlug(slug: string): Promise<Category | null> {
    const supabase = await createClient();

    const { data, error } = await supabase
        .from('categories')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error) {
        console.error('Error fetching category:', error);
        return null;
    }

    return data as Category;
}
