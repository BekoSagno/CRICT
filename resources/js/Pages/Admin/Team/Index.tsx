import { Head, Link, router } from '@inertiajs/react';
import { User } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
    ActionButtons,
    EmptyState,
    FilterBar,
    PageHeader,
    Pagination,
    StatusBadge,
} from '@/Components/Admin/ListHelpers';
import AdminLayout from '@/Layouts/AdminLayout';
import { TeamMember } from '@/types';

interface Paginated {
    data: TeamMember[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

interface Props {
    members: Paginated;
    filters: { search?: string; is_active?: string };
}

export default function TeamIndex({ members, filters }: Props) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');

    const submitFilters = (e: FormEvent) => {
        e.preventDefault();
        router.get(
            route('admin.team.index'),
            {
                search: search || undefined,
                is_active: isActive !== '' ? isActive : undefined,
            },
            { preserveState: true },
        );
    };

    return (
        <AdminLayout>
            <Head title="Équipe" />
            <PageHeader
                title="Équipe"
                total={members.total}
                addHref={route('admin.team.create')}
                addLabel="Ajouter un membre"
            />
            <FilterBar
                onSubmit={submitFilters}
                search={search}
                setSearch={setSearch}
                isActive={isActive}
                setIsActive={setIsActive}
            />
            {members.data.length === 0 ? (
                <EmptyState
                    icon={User}
                    message="Aucun membre"
                    addHref={route('admin.team.create')}
                    addLabel="Ajouter un membre"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Membre</th>
                                <th className="px-5 py-4">Poste</th>
                                <th className="px-5 py-4">Ordre</th>
                                <th className="px-5 py-4">Statut</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {members.data.map((m) => (
                                <tr key={m.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <div className="flex items-center gap-3">
                                            {m.photo_url ? (
                                                <img
                                                    src={m.photo_url}
                                                    alt=""
                                                    className="h-10 w-10 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-crict-blue-soft text-crict-blue">
                                                    <User className="h-5 w-5" />
                                                </div>
                                            )}
                                            <span className="font-semibold text-gray-800">
                                                {m.full_name ?? `${m.first_name} ${m.last_name}`}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">{m.role}</td>
                                    <td className="px-5 py-4">{m.order}</td>
                                    <td className="px-5 py-4">
                                        <StatusBadge active={m.is_active} />
                                    </td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.team.edit', m.id)}
                                            onDelete={() => {
                                                if (
                                                    confirm(
                                                        `Supprimer ${m.first_name} ${m.last_name} ?`,
                                                    )
                                                ) {
                                                    router.delete(route('admin.team.destroy', m.id));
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
            <Pagination links={members.links} />
        </AdminLayout>
    );
}
