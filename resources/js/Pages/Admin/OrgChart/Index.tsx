import { Head, Link, router } from '@inertiajs/react';
import { Edit, Network, Plus, Trash2 } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { ActionButtons, EmptyState, PageHeader, Pagination } from '@/Components/Admin/ListHelpers';

interface OrgNode {
    id: number;
    parent_id: number | null;
    title: string;
    subtitle: string | null;
    is_highlight: boolean;
    order: number;
    parent?: { id: number; title: string } | null;
}

export default function OrgChartIndex({ nodes }: { nodes: OrgNode[] }) {
    return (
        <AdminLayout>
            <Head title="Organigramme" />
            <PageHeader
                title="Organigramme"
                total={nodes.length}
                addHref={route('admin.org-chart.create')}
                addLabel="Ajouter un nœud"
            />
            {nodes.length === 0 ? (
                <EmptyState
                    icon={Network}
                    message="Aucun nœud dans l'organigramme"
                    addHref={route('admin.org-chart.create')}
                    addLabel="Créer l'organigramme"
                />
            ) : (
                <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-card">
                    <table className="w-full text-left text-sm">
                        <thead className="border-b bg-gray-50 text-xs font-semibold uppercase text-gray-500">
                            <tr>
                                <th className="px-5 py-4">Poste</th>
                                <th className="px-5 py-4">Rattaché à</th>
                                <th className="px-5 py-4">Ordre</th>
                                <th className="px-5 py-4">Vedette</th>
                                <th className="px-5 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100">
                            {nodes.map((n) => (
                                <tr key={n.id} className="hover:bg-gray-50">
                                    <td className="px-5 py-4">
                                        <p className="font-semibold text-gray-800">{n.title}</p>
                                        {n.subtitle && <p className="text-xs text-gray-500">{n.subtitle}</p>}
                                    </td>
                                    <td className="px-5 py-4 text-gray-600">{n.parent?.title ?? '— Racine —'}</td>
                                    <td className="px-5 py-4">{n.order}</td>
                                    <td className="px-5 py-4">{n.is_highlight ? 'Oui' : '—'}</td>
                                    <td className="px-5 py-4">
                                        <ActionButtons
                                            editHref={route('admin.org-chart.edit', n.id)}
                                            onDelete={() => {
                                                if (confirm(`Supprimer « ${n.title} » et ses enfants ?`)) {
                                                    router.delete(route('admin.org-chart.destroy', n.id));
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
        </AdminLayout>
    );
}
