import { Head, Link, router } from '@inertiajs/react';
import { ScrollText, Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { RegulatoryText } from '@/types';
import { ActionButtons, EmptyState, PageHeader, Pagination } from '@/Components/Admin/ListHelpers';
import { documentTypes } from '@/config/catalog';

interface Paginated {
    data: RegulatoryText[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

export default function RegulatoryTextsIndex({
    texts,
    filters,
    types,
}: {
    texts: Paginated;
    filters: { search?: string; type?: string };
    types: Record<string, string>;
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [type, setType] = useState(filters.type ?? '');
    const labels = types ?? documentTypes;

    return (
        <AdminLayout>
            <Head title="Textes & documents" />
            <PageHeader
                title="Textes & documents"
                total={texts.total}
                addHref={route('admin.regulatory-texts.create')}
                addLabel="Ajouter un document"
            />
            <form
                onSubmit={(e: FormEvent) => {
                    e.preventDefault();
                    router.get(route('admin.regulatory-texts.index'), {
                        search: search || undefined,
                        type: type || undefined,
                    }, { preserveState: true });
                }}
                className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-card"
            >
                <div className="min-w-[220px] flex-1">
                    <input
                        type="search"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Rechercher…"
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                    />
                </div>
                <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                >
                    <option value="">Tous les types</option>
                    {Object.entries(labels).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                    ))}
                </select>
                <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-crict-blue px-5 py-2.5 text-sm font-semibold text-white"
                >
                    <Search className="h-4 w-4" />
                    Filtrer
                </button>
            </form>
            {texts.data.length === 0 ? (
                <EmptyState
                    icon={ScrollText}
                    message="Aucun document"
                    addHref={route('admin.regulatory-texts.create')}
                    addLabel="Ajouter un document"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Titre</th>
                                <th className="px-5 py-4">Type</th>
                                <th className="px-5 py-4">Fichier</th>
                                <th className="px-5 py-4">Ordre</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {texts.data.map((t) => (
                                <tr key={t.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4 font-semibold text-gray-800">{t.title}</td>
                                    <td className="px-5 py-4 text-gray-700">{labels[t.type] ?? t.type}</td>
                                    <td className="px-5 py-4">
                                        {t.file_url ? (
                                            <Link
                                                href={t.file_url}
                                                target="_blank"
                                                className="text-crict-blue hover:underline"
                                            >
                                                Télécharger
                                            </Link>
                                        ) : (
                                            '—'
                                        )}
                                    </td>
                                    <td className="px-5 py-4">{t.order}</td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.regulatory-texts.edit', t.id)}
                                            onDelete={() => {
                                                if (confirm(`Supprimer « ${t.title} » ?`)) {
                                                    router.delete(route('admin.regulatory-texts.destroy', t.id));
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
            <Pagination links={texts.links} />
        </AdminLayout>
    );
}
