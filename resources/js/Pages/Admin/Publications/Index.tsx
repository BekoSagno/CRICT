import { Head, Link, router } from '@inertiajs/react';
import { FileText, Search, Star } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Publication } from '@/types';
import { ActionButtons, EmptyState, PageHeader, Pagination, StatusBadge } from '@/Components/Admin/ListHelpers';

const types: Record<string, string> = {
    article: 'Article',
    rapport: 'Rapport',
    conference: 'Conférence',
    these: 'Thèse',
    autre: 'Autre',
};

interface Paginated {
    data: Publication[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

function formatDate(v: string | null | undefined) {
    if (!v) return '—';
    return new Date(v).toLocaleDateString('fr-FR');
}

export default function PublicationsIndex({
    publications,
    filters,
}: {
    publications: Paginated;
    filters: { search?: string; type?: string; is_active?: string };
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');
    const [type, setType] = useState(filters.type ?? '');

    const submitFilters = (e: FormEvent) => {
        e.preventDefault();
        router.get(route('admin.publications.index'), {
            search: search || undefined,
            type: type || undefined,
            is_active: isActive !== '' ? isActive : undefined,
        }, { preserveState: true });
    };

    return (
        <AdminLayout>
            <Head title="Publications" />
            <PageHeader
                title="Publications"
                total={publications.total}
                addHref={route('admin.publications.create')}
                addLabel="Ajouter une publication"
            />
            <form
                onSubmit={submitFilters}
                className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-card"
            >
                <div className="min-w-[200px] flex-1">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Recherche
                    </label>
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                    />
                </div>
                <div className="w-44">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Type
                    </label>
                    <select
                        value={type}
                        onChange={(e) => setType(e.target.value)}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                    >
                        <option value="">Tous</option>
                        {Object.entries(types).map(([k, l]) => (
                            <option key={k} value={k}>
                                {l}
                            </option>
                        ))}
                    </select>
                </div>
                <div className="w-40">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Statut
                    </label>
                    <select
                        value={isActive}
                        onChange={(e) => setIsActive(e.target.value)}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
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
            {publications.data.length === 0 ? (
                <EmptyState
                    icon={FileText}
                    message="Aucune publication"
                    addHref={route('admin.publications.create')}
                    addLabel="Ajouter une publication"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Titre</th>
                                <th className="px-5 py-4">Type</th>
                                <th className="px-5 py-4">Date</th>
                                <th className="px-5 py-4">PDF</th>
                                <th className="px-5 py-4">Statut</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {publications.data.map((p) => (
                                <tr key={p.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="font-semibold text-gray-800">{p.title}</span>
                                            {p.is_featured && (
                                                <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                                            )}
                                        </div>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="rounded-full bg-crict-blue-soft px-2 py-0.5 text-xs font-semibold text-crict-blue">
                                            {types[p.type] ?? p.type}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {formatDate(p.published_at)}
                                    </td>
                                    <td className="px-5 py-4">
                                        {p.file_url ? (
                                            <Link
                                                href={p.file_url}
                                                target="_blank"
                                                className="text-crict-blue hover:underline"
                                            >
                                                PDF
                                            </Link>
                                        ) : (
                                            '—'
                                        )}
                                    </td>
                                    <td className="px-5 py-4">
                                        <StatusBadge active={p.is_active ?? true} />
                                    </td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.publications.edit', p.id)}
                                            onDelete={() => {
                                                if (confirm(`Supprimer « ${p.title} » ?`)) {
                                                    router.delete(route('admin.publications.destroy', p.id));
                                                }
                                            }}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
            <Pagination links={publications.links} />
        </AdminLayout>
    );
}
