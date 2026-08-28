import { Head, Link, router } from '@inertiajs/react';
import { ExternalLink, Handshake, Plus } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { Partner } from '@/types';
import { ActionButtons, EmptyState, FilterBar, PageHeader, Pagination, StatusBadge } from '@/Components/Admin/ListHelpers';

interface Paginated { data: Partner[]; links: Array<{ url: string | null; label: string; active: boolean }>; total: number; }

export default function PartnersIndex({ partners, filters }: { partners: Paginated; filters: { search?: string; is_active?: string } }) {
    const [search, setSearch] = useState(filters.search ?? '');
    const [isActive, setIsActive] = useState(filters.is_active ?? '');

    return (
        <AdminLayout>
            <Head title="Partenaires" />
            <PageHeader title="Partenaires" total={partners.total} addHref={route('admin.partners.create')} addLabel="Ajouter un partenaire" />
            <FilterBar onSubmit={(e) => { e.preventDefault(); router.get(route('admin.partners.index'), { search: search || undefined, is_active: isActive !== '' ? isActive : undefined }, { preserveState: true }); }} search={search} setSearch={setSearch} isActive={isActive} setIsActive={setIsActive} />
            {partners.data.length === 0 ? (
                <EmptyState icon={Handshake} message="Aucun partenaire" addHref={route('admin.partners.create')} addLabel="Ajouter un partenaire" />
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {partners.data.map((p) => (
                        <article key={p.id} className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-card">
                            <div className="mb-4 flex h-24 items-center justify-center rounded-lg bg-gray-50">
                                {p.logo_url ? <img src={p.logo_url} alt={p.name} className="max-h-20 max-w-full object-contain" /> : <Handshake className="h-10 w-10 text-crict-blue/30" />}
                            </div>
                            <h3 className="font-bold text-gray-800">{p.name}</h3>
                            {p.website_url && (
                                <a href={p.website_url} target="_blank" rel="noreferrer" className="mt-1 inline-flex items-center gap-1 text-xs text-crict-blue hover:underline">
                                    <ExternalLink className="h-3 w-3" />Site web
                                </a>
                            )}
                            <div className="mt-3 flex items-center justify-between">
                                <StatusBadge active={p.is_active} />
                                <span className="text-xs text-gray-500">Ordre {p.order}</span>
                            </div>
                            <div className="mt-4 border-t pt-4">
                                <ActionButtons editHref={route('admin.partners.edit', p.id)} onDelete={() => { if (confirm(`Supprimer ${p.name} ?`)) router.delete(route('admin.partners.destroy', p.id)); }} />
                            </div>
                        </article>
                    ))}
                </div>
            )}
            <Pagination links={partners.links} />
        </AdminLayout>
    );
}
