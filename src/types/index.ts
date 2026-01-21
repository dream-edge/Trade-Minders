// Trade Minders Ltd - TypeScript Type Definitions

// Product Types
export interface Product {
    id: string;
    name: string;
    slug: string;
    description: string;
    price: number;
    compareAtPrice?: number;
    sale_price?: number;
    categoryId: string;
    category?: Category;
    images: string[];
    stock: number;
    rating: number;
    reviewCount: number;
    variants?: ProductVariant[];
    featured?: boolean;
    createdAt: string;
}

export interface ProductVariant {
    id: string;
    productId: string;
    name: string;
    type: 'size' | 'color' | 'material';
    value: string;
    priceAdjustment?: number;
    stock: number;
}

// Category Types
export interface Category {
    id: string;
    name: string;
    slug: string;
    description?: string;
    imageUrl?: string;
    productCount?: number;
}

// Cart Types
export interface CartItem {
    id: string;
    productId: string;
    product: Product;
    quantity: number;
    selectedVariants?: Record<string, string>;
}

export interface Cart {
    items: CartItem[];
    subtotal: number;
    shipping: number;
    total: number;
}

// Order Types
export interface Order {
    id: string;
    userId: string;
    status: OrderStatus;
    items: OrderItem[];
    subtotal: number;
    shipping: number;
    total: number;
    shippingAddress: Address;
    billingAddress?: Address;
    paymentMethod?: string;
    createdAt: string;
    updatedAt: string;
}

export type OrderStatus =
    | 'pending'
    | 'confirmed'
    | 'processing'
    | 'shipped'
    | 'delivered'
    | 'cancelled'
    | 'refunded';

export interface OrderItem {
    id: string;
    orderId: string;
    productId: string;
    product: Product;
    quantity: number;
    price: number;
    selectedVariants?: Record<string, string>;
}

// User Types
export interface User {
    id: string;
    email: string;
    firstName?: string;
    lastName?: string;
    phone?: string;
    avatarUrl?: string;
    addresses: Address[];
    createdAt: string;
}

export interface Address {
    id: string;
    userId: string;
    label?: string;
    firstName: string;
    lastName: string;
    company?: string;
    addressLine1: string;
    addressLine2?: string;
    city: string;
    state?: string;
    postalCode: string;
    country: string;
    phone?: string;
    isDefault: boolean;
}

// Wishlist Types
export interface WishlistItem {
    id: string;
    userId: string;
    productId: string;
    product: Product;
    createdAt: string;
}

// Review Types
export interface Review {
    id: string;
    productId: string;
    userId: string;
    user?: Pick<User, 'firstName' | 'lastName' | 'avatarUrl'>;
    rating: number;
    title?: string;
    content: string;
    createdAt: string;
}

// Filter & Sort Types
export interface ProductFilters {
    category?: string;
    minPrice?: number;
    maxPrice?: number;
    minRating?: number;
    inStock?: boolean;
    search?: string;
}

export type SortOption =
    | 'featured'
    | 'newest'
    | 'price-asc'
    | 'price-desc'
    | 'rating'
    | 'bestselling';

// Pagination Types
export interface PaginationParams {
    page: number;
    limit: number;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
    hasMore: boolean;
}

// API Response Types
export interface ApiResponse<T> {
    data?: T;
    error?: string;
    message?: string;
}

// Newsletter Types
export interface NewsletterSubscription {
    email: string;
    subscribedAt: string;
}
