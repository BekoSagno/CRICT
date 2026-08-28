import { Head, Link, router } from '@inertiajs/react';
import { Edit, Eye, EyeOff, Newspaper, Search, Star, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { EmptyState, PageHeader, Pagination } from '@/Components/Admin/ListHelpers';
import AdminLayout from '@/Layouts/AdminLayout';
import { NewsItem } from '@/types';

interface PaginatedNews {
    data: NewsItem[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

interface Props {
    news: PaginatedNews;
    filters: {
        search?: string;
        category?: string;
        is_active?: string;
    };
}

const categories = [
    { value: 'recherche', label: 'Recherche' },
    { value: 'evenement', label: 'Événement' },
    { value: 'partenariat', label: 'Partenariat' },
    { value: 'distinction', label: 'Distinction' },
    { value: 'autre', label: 'Autre' },
];

const categoryColors: Record<string, string> = {
    recherche: 'text-crict-blue',
    evenement: 'text-emerald-600',
    partenariat: 'text-amber-600',
    distinction: 'text-red-600',
    autre: 'text-gray-600',
};

function formatDate(value: string | null) {
    if (!value) return '—';
    return new Date(value).toLocaleDateString('fr-FR');
}

export default function NewsIndex({ news, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [category, setCategory] = useState(filters.category ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');

    const submitFilters = (e: FormEvent) => {
        e.preventDefault();
        router.get(route('admin.news.index'), {
            search: search || undefined,
            category: category || undefined,
            is_active: isActive !== '' ? isActive : undefined,
        }, { preserveState: true });
    };

    const destroy = (item: NewsItem) => {
        if (!confirm(`Supprimer « ${item.title} » ?`)) return;
        router.delete(route('admin.news.destroy', item.id));
    };

    return (
        <AdminLayout>
            <Head title="Actualités" />

            <PageHeader
                title="Actualités"
                total={news.total}
                addHref={route('admin.news.create')}
                addLabel="Ajouter une actualité"
            />

            <form
                onSubmit={submitFilters}
                className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-card"
            >
                <div className="min-w-[220px] flex-1">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Recherche
                    </label>
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Titre ou extrait…"
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm focus:border-crict-blue focus:outline-none focus:ring-4 focus:ring-crict-blue/10"
                    />
                </div>
                <div className="w-full sm:w-48">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Catégorie
                    </label>
                    <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm focus:border-crict-blue focus:outline-none"
                    >
                        <option value="">Toutes</option>
                        {categories.map((c) => (
                            <option key={c.value} value={c.value}>
                                {c.label}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="w-full sm:w-40">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Statut
                    </label>
                    <select
                        value={isActive}
                        onChange={(e) => setIsActive(e.target.value)}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm focus:border-crict-blue focus:outline-none"
                    >
                        <option value="">Tous</option>
                        <option value="1">Actifs</option>
                        <option value="0">Inactifs</option>
                    </select>
                </div>
                <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-crict-blue px-5 py-2.5 text-sm font-semibold text-white"
                >
                    <Search className="h-4 w-4" />
                    Filtrer
                </button>
            </form>

            {news.data.length === 0 ? (
                <EmptyState
                    icon={Newspaper}
                    message="Aucune actualité trouvée"
                    addHref={route('admin.news.create')}
                    addLabel="Ajouter une actualité"
                />
            ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {news.data.map((item) => (
                        <article
                            key={item.id}
                            className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
                        >
                            <div className="relative h-48 bg-gradient-to-br from-crict-blue to-crict-blue-mid">
                                {item.image_url ? (
                                    <img
                                        src={item.image_url}
                                        alt={item.title}
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-full items-center justify-center text-5xl text-white/40">
                                        📰
                                    </div>
                                )}
                                <div className="absolute right-3 top-3 flex flex-col gap-2">
                                    {item.is_featured && (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-1 text-xs font-bold text-black">
                                            <Star className="h-3 w-3 fill-current" />
                                            Vedette
                                        </span>
                                    )}
                                    {!item.is_active && (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-gray-600/90 px-2.5 py-1 text-xs font-semibold text-white">
                                            <EyeOff className="h-3 w-3" />
                                            Inactif
                                        </span>
                                    )}
                                </div>
                            </div>
                            <div className="p-5">
                                <div className="mb-3 flex items-center gap-3 text-xs text-gray-500">
                                    <span
                                        className={`font-semibold ${categoryColors[item.category ?? 'autre']}`}
                                    >
                                        {categories.find((c) => c.value === item.category)?.label ??
                                            item.category}
                                    </span>
                                    <span>{formatDate(item.published_at)}</span>
                                    <span className="inline-flex items-center gap-1">
                                        <Eye className="h-3 w-3" />
                                        Ordre {item.order}
                                    </span>
                                </div>
                                <h3 className="line-clamp-2 text-lg font-bold text-gray-800">{item.title}</h3>
                                {item.excerpt && (
                                    <p className="mt-2 line-clamp-3 text-sm text-gray-600">{item.excerpt}</p>
                                )}
                                <div className="mt-5 flex justify-end gap-2 border-t border-gray-100 pt-4">
                                    <Link
                                        href={route('admin.news.edit', item.id)}
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white transition hover:bg-sky-600"
                                        title="Modifier"
                                    >
                                        <Edit className="h-4 w-4" />
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => destroy(item)}
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white transition hover:bg-red-600"
                                        title="Supprimer"
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            )}

            <Pagination links={news.links} />
        </AdminLayout>
    );
}
