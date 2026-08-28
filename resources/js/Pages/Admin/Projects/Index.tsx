import { Head, router } from '@inertiajs/react';
import { Projector } from 'lucide-react';
import { FormEvent, useState } from 'react';
import { ActionButtons, EmptyState, PageHeader, Pagination } from '@/Components/Admin/ListHelpers';
import AdminLayout from '@/Layouts/AdminLayout';
import { projectStatuses } from '@/config/catalog';
import { stripHtml } from '@/lib/html';
import { Project } from '@/types';

interface Paginated {
    data: Project[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

export default function ProjectsIndex({
    projects,
    filters,
    statuses,
}: {
    projects: Paginated;
    filters: { search?: string; status?: string };
    statuses: Record<string, string>;
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [status, setStatus] = useState(filters.status ?? '');
    const labels = statuses ?? projectStatuses;

    return (
        <AdminLayout>
            <Head title="Projets" />
            <PageHeader
                title="Projets"
                total={projects.total}
                addHref={route('admin.projects.create')}
                addLabel="Ajouter un projet"
            />
            <form
                onSubmit={(e: FormEvent) => {
                    e.preventDefault();
                    router.get(
                        route('admin.projects.index'),
                        {
                            search: search || undefined,
                            status: status || undefined,
                        },
                        { preserveState: true },
                    );
                }}
                className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-card"
            >
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Rechercher…"
                    className="w-full max-w-md rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                />
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    className="rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                >
                    <option value="">Toutes les catégories</option>
                    {Object.entries(labels).map(([value, label]) => (
                        <option key={value} value={value}>{label}</option>
                    ))}
                </select>
                <button type="submit" className="rounded-lg bg-crict-blue px-5 py-2.5 text-sm font-semibold text-white">
                    Filtrer
                </button>
            </form>
            {projects.data.length === 0 ? (
                <EmptyState
                    icon={Projector}
                    message="Aucun projet"
                    addHref={route('admin.projects.create')}
                    addLabel="Ajouter un projet"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Titre</th>
                                <th className="px-5 py-4">Catégorie</th>
                                <th className="px-5 py-4">Avancement</th>
                                <th className="px-5 py-4">Description</th>
                                <th className="px-5 py-4">Ordre</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {projects.data.map((p) => (
                                <tr key={p.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4 font-semibold text-gray-800">{p.title}</td>
                                    <td className="px-5 py-4 text-gray-700">{labels[p.status] ?? p.status}</td>
                                    <td className="px-5 py-4 text-gray-700">
                                        {typeof p.progress === 'number' ? `${p.progress}%` : '—'}
                                    </td>
                                    <td className="max-w-xs truncate px-5 py-4 text-gray-600">
                                        {stripHtml(p.description) || '—'}
                                    </td>
                                    <td className="px-5 py-4">{p.order}</td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.projects.edit', p.id)}
                                            onDelete={() => {
                                                if (confirm(`Supprimer « ${p.title} » ?`)) {
                                                    router.delete(route('admin.projects.destroy', p.id));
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
            <Pagination links={projects.links} />
        </AdminLayout>
    );
}
