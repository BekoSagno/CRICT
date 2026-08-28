import { Head, useForm } from '@inertiajs/react';
import { Loader2, Network, Save, Settings2 } from 'lucide-react';
import { FormEvent } from 'react';
import AdminFormShell, { AdminField, AdminFormSection, AdminToggle, adminInputClass } from '@/Components/Admin/AdminForm';
import AdminLayout from '@/Layouts/AdminLayout';

interface ParentOption { id: number; title: string; parent_id: number | null; }

interface OrgNode {
    id: number;
    parent_id: number | null;
    title: string;
    subtitle: string | null;
    is_highlight: boolean;
    order: number;
}

export default function OrgChartForm({
    node,
    parents,
    nextOrder,
}: {
    node: OrgNode | null;
    parents: ParentOption[];
    nextOrder: number;
}) {
    const isEdit = Boolean(node);
    const { data, setData, post, put, processing, errors, transform } = useForm({
        parent_id: node?.parent_id?.toString() ?? '',
        title: node?.title ?? '',
        subtitle: node?.subtitle ?? '',
        order: node?.order ?? nextOrder,
        is_highlight: node?.is_highlight ?? false,
    });

    transform((formData) => ({
        ...formData,
        parent_id: formData.parent_id ? parseInt(formData.parent_id, 10) : null,
    }));

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit && node) put(route('admin.org-chart.update', node.id));
        else post(route('admin.org-chart.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau nœud'} />
            <AdminFormShell title={isEdit ? 'Modifier' : 'Ajouter à l\'organigramme'} backHref={route('admin.org-chart.index')}>
                <form onSubmit={submit} className="max-w-2xl space-y-5">
                    <AdminFormSection title="Position" icon={<Network className="h-4 w-4 text-crict-blue" />}>
                        <AdminField label="Rattaché à (parent)" hint="Laisser vide pour un nœud racine">
                            <select value={data.parent_id} onChange={(e) => setData('parent_id', e.target.value)} className={adminInputClass()}>
                                <option value="">— Racine —</option>
                                {parents.map((p) => (
                                    <option key={p.id} value={p.id}>{p.title}</option>
                                ))}
                            </select>
                        </AdminField>
                        <AdminField label="Titre du poste" required>
                            <input value={data.title} onChange={(e) => setData('title', e.target.value)} className={adminInputClass()} />
                            {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                        </AdminField>
                        <AdminField label="Sous-titre / service">
                            <input value={data.subtitle} onChange={(e) => setData('subtitle', e.target.value)} className={adminInputClass()} />
                        </AdminField>
                    </AdminFormSection>
                    <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
                        <AdminField label="Ordre">
                            <input type="number" min={0} value={data.order} onChange={(e) => setData('order', parseInt(e.target.value, 10) || 0)} className={adminInputClass()} />
                        </AdminField>
                        <AdminToggle id="is_highlight" label="Mettre en vedette (style directeur)" checked={data.is_highlight} onChange={(c) => setData('is_highlight', c)} />
                    </AdminFormSection>
                    <button type="submit" disabled={processing} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
                        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        {isEdit ? 'Enregistrer' : 'Ajouter'}
                    </button>
                </form>
            </AdminFormShell>
        </AdminLayout>
    );
}
