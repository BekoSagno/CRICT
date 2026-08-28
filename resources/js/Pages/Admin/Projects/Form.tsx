import { Head, useForm } from '@inertiajs/react';
import { Loader2, Projector, Save, Settings2 } from 'lucide-react';
import { FormEvent } from 'react';
import AdminFormShell, { AdminField, AdminFormGrid, AdminFormSection, AdminToggle, adminInputClass } from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import AdminLayout from '@/Layouts/AdminLayout';
import { Project } from '@/types';

export default function ProjectForm({
    project,
    nextOrder,
    statuses,
}: {
    project: Project | null;
    nextOrder: number;
    statuses: Record<string, string>;
}) {
    const isEdit = Boolean(project);
    const { data, setData, post, put, processing, errors } = useForm({
        title: project?.title ?? '',
        description: project?.description ?? '',
        status: project?.status ?? 'realise',
        website_url: project?.website_url ?? '',
        progress: project?.progress ?? '',
        order: project?.order ?? nextOrder,
        is_featured: project?.is_featured ?? true,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit && project) put(route('admin.projects.update', project.id));
        else post(route('admin.projects.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau projet'} />
            <AdminFormShell title={isEdit ? 'Modifier' : 'Ajouter un projet'} backHref={route('admin.projects.index')}>
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <AdminFormSection title="Projet" icon={<Projector className="h-4 w-4 text-crict-blue" />}>
                            <AdminField label="Titre" required>
                                <input value={data.title} onChange={(e) => setData('title', e.target.value)} className={adminInputClass()} />
                                {errors.title && <p className="mt-1 text-sm text-red-600">{errors.title}</p>}
                            </AdminField>
                            <AdminField label="Catégorie" required>
                                <select
                                    value={data.status}
                                    onChange={(e) => setData('status', e.target.value as Project['status'])}
                                    className={adminInputClass()}
                                >
                                    {Object.entries(statuses).map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                                </select>
                                {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
                            </AdminField>
                            <AdminField label="Lien du projet (optionnel)">
                                <input
                                    type="url"
                                    value={data.website_url}
                                    onChange={(e) => setData('website_url', e.target.value)}
                                    placeholder="https://…"
                                    className={adminInputClass()}
                                />
                                {errors.website_url && <p className="mt-1 text-sm text-red-600">{errors.website_url}</p>}
                            </AdminField>
                            <AdminField label="Taux d'avancement (%)">
                                <input
                                    type="number"
                                    min={0}
                                    max={100}
                                    value={data.progress}
                                    onChange={(e) => setData('progress', e.target.value === '' ? '' : parseInt(e.target.value, 10))}
                                    placeholder="Ex. 15"
                                    className={adminInputClass()}
                                />
                                {errors.progress && <p className="mt-1 text-sm text-red-600">{errors.progress}</p>}
                            </AdminField>
                            <AdminField label="Description">
                                <RichTextEditor value={data.description} onChange={(v) => setData('description', v)} />
                            </AdminField>
                        </AdminFormSection>
                        <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
                            <AdminField label="Ordre">
                                <input type="number" min={0} value={data.order} onChange={(e) => setData('order', parseInt(e.target.value, 10) || 0)} className={adminInputClass()} />
                            </AdminField>
                            <AdminToggle id="is_featured" label="Projet en vedette" checked={data.is_featured} onChange={(c) => setData('is_featured', c)} />
                        </AdminFormSection>
                    </AdminFormGrid>
                    <div className="mt-8 flex justify-end border-t pt-6">
                        <button type="submit" disabled={processing} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
                            {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}{isEdit ? 'Enregistrer' : 'Ajouter'}
                        </button>
                    </div>
                </form>
            </AdminFormShell>
        </AdminLayout>
    );
}
