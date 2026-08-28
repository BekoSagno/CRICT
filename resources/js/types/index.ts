export interface User {
    id: number;
    name: string;
    email: string;
    email_verified_at?: string;
}

export interface PageSection {
    id: number;
    section_key: string;
    title: string | null;
    subtitle: string | null;
    content: string | null;
    media_url: string | null;
    meta_data: Record<string, unknown> | null;
    updated_at: string;
    updater?: User;
}

export interface Laboratory {
    id: number;
    department_id: number;
    name: string;
    description: string | null;
    head_person: string | null;
    order: number;
    department?: { id: number; name: string };
}

export interface LaboratoryListItem extends Laboratory {}

export interface DepartmentOption {
    id: number;
    name: string;
}

export interface Department {
    id: number;
    name: string;
    description: string | null;
    image_url: string | null;
    order: number;
    is_active: boolean;
    laboratories?: Laboratory[];
    laboratories_count?: number;
}

export interface DepartmentListItem extends Department {
    laboratories_count?: number;
}

export interface TeamMember {
    id: number;
    first_name: string;
    last_name: string;
    full_name?: string;
    role: string;
    bio?: string | null;
    photo_url: string | null;
    order: number;
    is_active: boolean;
}

export interface NewsItem {
    id: number;
    title: string;
    excerpt: string | null;
    content: string | null;
    image_url: string | null;
    category: string | null;
    published_at: string | null;
    order: number;
    is_active: boolean;
    is_featured: boolean;
    created_at?: string;
    updated_at?: string;
}

export interface Project {
    id: number;
    title: string;
    description: string | null;
    status: 'realise' | 'en_cours' | 'perspectives';
    website_url: string | null;
    progress?: number | null;
    is_featured: boolean;
    order: number;
}

export interface Publication {
    id: number;
    title: string;
    type: string;
    description: string | null;
    file_url: string | null;
    order: number;
    is_featured?: boolean;
    published_at?: string | null;
    is_active?: boolean;
}

export interface RegulatoryText {
    id: number;
    title: string;
    type: string;
    description: string | null;
    file_url: string | null;
    order: number;
}

export interface Partner {
    id: number;
    name: string;
    logo_url: string | null;
    website_url: string | null;
    order: number;
    is_active: boolean;
}

export interface Testimonial {
    id: number;
    author_name: string;
    author_role: string | null;
    content: string;
    order: number;
    is_active: boolean;
}

export interface AuditLog {
    id: number;
    user?: User;
    action: 'created' | 'updated' | 'deleted';
    model_type: string;
    model_id: number;
    old_values: Record<string, unknown> | null;
    new_values: Record<string, unknown> | null;
    ip_address: string | null;
    created_at: string;
}

export type PageProps<
    T extends Record<string, unknown> = Record<string, unknown>,
> = T & {
    auth: {
        user: User | null;
    };
    flash?: {
        success?: string;
    };
};
