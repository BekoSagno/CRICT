import { Head, router } from '@inertiajs/react';
import { MessageSquareQuote } from 'lucide-react';
import { useState, FormEvent } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Testimonial } from '@/types';
import { ActionButtons, EmptyState, FilterBar, PageHeader, Pagination, StatusBadge } from '@/Components/Admin/ListHelpers';

interface Paginated {
    data: Testimonial[];
    links: Array<{ url: string | null; label: string; active: boolean }>;
    total: number;
}

export default function TestimonialsIndex({
    testimonials,
    filters,
}: {
    testimonials: Paginated;
    filters: { search?: string; is_active?: string };
}) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');

    return (
        <AdminLayout>
            <Head title="Témoignages" />
            <PageHeader
                title="Témoignages"
                total={testimonials.total}
                addHref={route('admin.testimonials.create')}
                addLabel="Ajouter un témoignage"
            />
            <FilterBar
                onSubmit={(e: FormEvent) => {
                    e.preventDefault();
                    router.get(route('admin.testimonials.index'), {
                        search: search || undefined,
                        is_active: isActive !== '' ? isActive : undefined,
                    }, { preserveState: true });
                }}
                search={search}
                setSearch={setSearch}
                isActive={isActive}
                setIsActive={setIsActive}
            />
            {testimonials.data.length === 0 ? (
                <EmptyState
                    icon={MessageSquareQuote}
                    message="Aucun témoignage"
                    addHref={route('admin.testimonials.create')}
                    addLabel="Ajouter un témoignage"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Auteur</th>
                                <th className="px-5 py-4">Contenu</th>
                                <th className="px-5 py-4">Ordre</th>
                                <th className="px-5 py-4">Statut</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {testimonials.data.map((t) => (
                                <tr key={t.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-gray-800">{t.author_name}</p>
                                        {t.author_role && (
                                            <p className="text-xs text-gray-500">{t.author_role}</p>
                                        )}
                                    </td>
                                    <td className="max-w-md truncate px-5 py-4 text-gray-600">
                                        {t.content}
                                    </td>
                                    <td className="px-5 py-4">{t.order}</td>
                                    <td className="px-5 py-4">
                                        <StatusBadge active={t.is_active} />
                                    </td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.testimonials.edit', t.id)}
                                            onDelete={() => {
                                                if (confirm(`Supprimer le témoignage de ${t.author_name} ?`)) {
                                                    router.delete(route('admin.testimonials.destroy', t.id));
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
            <Pagination links={testimonials.links} />
        </AdminLayout>
    );
}
