export interface User {
    id: number;
    name: string;
    email: string;
    role: string;
}

export interface Product {
    id: number;
    slug: string;
    name: string;
    tagline: string;
    description: string;
    status: string;
    category: string;
    repo_url: string | null;
    demo_url: string | null;
    stack: string | null;
    is_featured: boolean;
    sort_order: number;
}

export interface Post {
    id: number;
    slug: string;
    title: string;
    summary: string;
    body: string;
    tag: string;
    published_at: string | null;
}

export interface Inquiry {
    id: number;
    name: string;
    email: string;
    subject: string;
    message: string;
    status: string;
    created_at: string;
}

export interface Service {
    id: number;
    slug: string;
    name: string;
    host: string;
    endpoint_url: string;
    public_url: string | null;
    category: string;
    status: string;
    notes: string | null;
}

export interface DashboardStats {
    products: number;
    posts: number;
    unreadInquiries: number;
    services: number;
    apiKeys: number;
}

export interface SharedProps {
    [key: string]: unknown;
    name?: string;
    status?: string | null;
    auth?: {
        user: User | null;
    };
}
