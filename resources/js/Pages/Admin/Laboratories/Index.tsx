import { Head, Link, router } from '@inertiajs/react';
import { FlaskConical, Search } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
    ActionButtons,
    EmptyState,
    PageHeader,
    Pagination,
} from '@/Components/Admin/ListHelpers';
import AdminLayout from '@/Layouts/AdminLayout';
import { stripHtml } from '@/lib/html';
import { DepartmentOption, LaboratoryListItem } from '@/types';

interface PaginatedLaboratories {
    data: LaboratoryListItem[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

interface Props {
    laboratories: PaginatedLaboratories;
    departments: DepartmentOption[];
    filters: {
        search?: string;
        department_id?: string;
    };
}

export default function LaboratoriesIndex({ laboratories, departments, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [departmentId, setDepartmentId] = useState(filters.department_id ?? '');

    const submitFilters = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            route('admin.laboratories.index'),
            {
                search: search || undefined,
                department_id: departmentId || undefined,
            },
            { preserveState: true },
        );
    };

    const destroy = (item: LaboratoryListItem) => {
        if (!confirm(`Supprimer le laboratoire « ${item.name} » ?`)) return;
        router.delete(route('admin.laboratories.destroy', item.id));
    };

    return (
        <AdminLayout>
            <Head title="Laboratoires" />

            <PageHeader
                title="Laboratoires"
                total={laboratories.total}
                addHref={route('admin.laboratories.create')}
                addLabel="Ajouter un laboratoire"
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
                        placeholder="Nom, description, responsable…"
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm focus:border-crict-blue focus:outline-none"
                    />
                </div>
                <div className="w-full sm:w-56">
                    <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                        Département
                    </label>
                    <select
                        value={departmentId}
                        onChange={(e) => setDepartmentId(e.target.value)}
                        className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                    >
                        <option value="">Tous</option>
                        {departments.map((d) => (
                            <option key={d.id} value={d.id}>
                                {d.name}
                            </option>
                        ))}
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

            {laboratories.data.length === 0 ? (
                <EmptyState
                    icon={FlaskConical}
                    message="Aucun laboratoire"
                    addHref={route('admin.laboratories.create')}
                    addLabel="Ajouter un laboratoire"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b border-gray-200 bg-gray-50 text-xs font-semibold uppercase tracking-wide text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Laboratoire</th>
                                <th className="px-5 py-4">Département</th>
                                <th className="px-5 py-4">Responsable</th>
                                <th className="px-5 py-4">Ordre</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {laboratories.data.map((item) => (
                                <tr key={item.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-gray-800">{item.name}</p>
                                        <p className="mt-0.5 line-clamp-1 text-xs text-gray-500">
                                            {stripHtml(item.description) || '—'}
                                        </p>
                                    </td>
                                    <td className="px-5 py-4">
                                        <span className="inline-flex rounded-full bg-crict-blue-soft px-2.5 py-1 text-xs font-semibold text-crict-blue">
                                            {item.department?.name ?? '—'}
                                        </span>
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">
                                        {item.head_person || '—'}
                                    </td>
                                    <td className="px-5 py-4 font-medium text-gray-700">
                                        {item.order}
                                    </td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.laboratories.edit', item.id)}
                                            onDelete={() => destroy(item)}
                                        />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            <Pagination links={laboratories.links} />
        </AdminLayout>
    );
}
