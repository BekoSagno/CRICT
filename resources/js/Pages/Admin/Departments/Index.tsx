import { Head, Link, router } from '@inertiajs/react';
import { Building2, Edit, FlaskConical, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
    EmptyState,
    FilterBar,
    PageHeader,
    Pagination,
} from '@/Components/Admin/ListHelpers';
import AdminLayout from '@/Layouts/AdminLayout';
import { stripHtml } from '@/lib/html';
import { DepartmentListItem } from '@/types';

interface PaginatedDepartments {
    data: DepartmentListItem[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

interface Props {
    departments: PaginatedDepartments;
    filters: {
        search?: string;
        is_active?: string;
    };
}

export default function DepartmentsIndex({ departments, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');

    const submitFilters = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            route('admin.departments.index'),
            {
                search: search || undefined,
                is_active: isActive !== '' ? isActive : undefined,
            },
            { preserveState: true },
        );
    };

    const destroy = (item: DepartmentListItem) => {
        const labCount = item.laboratories_count ?? 0;
        const msg =
            labCount > 0
                ? `Supprimer « ${item.name} » et ses ${labCount} laboratoire(s) ?`
                : `Supprimer « ${item.name} » ?`;
        if (!confirm(msg)) return;
        router.delete(route('admin.departments.destroy', item.id));
    };

    return (
        <AdminLayout>
            <Head title="Départements" />

            <PageHeader
                title="Départements"
                total={departments.total}
                addHref={route('admin.departments.create')}
                addLabel="Ajouter un département"
            />

            <FilterBar
                onSubmit={submitFilters}
                search={search}
                setSearch={setSearch}
                isActive={isActive}
                setIsActive={setIsActive}
            />

            {departments.data.length === 0 ? (
                <EmptyState
                    icon={Building2}
                    message="Aucun département"
                    addHref={route('admin.departments.create')}
                    addLabel="Ajouter un département"
                />
            ) : (
                <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {departments.data.map((item) => (
                        <article
                            key={item.id}
                            className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card transition hover:-translate-y-1 hover:shadow-lift"
                        >
                            <div className="relative flex h-36 items-center justify-center overflow-hidden bg-gradient-to-br from-crict-blue to-crict-blue-mid">
                                {item.image_url ? (
                                    <img
                                        src={item.image_url}
                                        alt={item.name}
                                        className="absolute inset-0 h-full w-full object-cover"
                                    />
                                ) : (
                                    <Building2 className="h-14 w-14 text-white/40" />
                                )}
                                <span
                                    className={`absolute right-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
                                        item.is_active
                                            ? 'bg-emerald-500 text-white'
                                            : 'bg-gray-600 text-white'
                                    }`}
                                >
                                    {item.is_active ? 'Actif' : 'Inactif'}
                                </span>
                            </div>
                            <div className="flex flex-1 flex-col p-5">
                                <div className="mb-2 flex items-center gap-2">
                                    <span className="rounded bg-crict-blue-soft px-2 py-0.5 text-xs font-bold text-crict-blue">
                                        #{item.order}
                                    </span>
                                    <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
                                </div>
                                <p className="line-clamp-3 flex-1 text-sm text-gray-600">
                                    {stripHtml(item.description) || 'Aucune description'}
                                </p>
                                <div className="mt-4 flex items-center gap-2 text-sm text-gray-500">
                                    <FlaskConical className="h-4 w-4 text-crict-blue" />
                                    {item.laboratories_count ?? 0} laboratoire(s)
                                </div>
                                <div className="mt-5 flex gap-2 border-t border-gray-100 pt-4">
                                    <Link
                                        href={route('admin.departments.edit', item.id)}
                                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-sky-500 py-2 text-sm font-semibold text-white hover:bg-sky-600"
                                    >
                                        <Edit className="h-4 w-4" />
                                        Modifier
                                    </Link>
                                    <button
                                        type="button"
                                        onClick={() => destroy(item)}
                                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white hover:bg-red-600"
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

            <Pagination links={departments.links} />
        </AdminLayout>
    );
}
