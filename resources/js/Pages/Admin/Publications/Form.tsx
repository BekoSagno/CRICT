import { Head, useForm } from '@inertiajs/react';
import { FileText, Loader2, Save, Settings2 } from 'lucide-react';
import { FormEvent } from 'react';
import AdminFormShell, {
    AdminField,
    AdminFormGrid,
    AdminFormSection,
    AdminToggle,
    adminInputClass,
} from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import AdminLayout from '@/Layouts/AdminLayout';
import { Publication } from '@/types';

const types = [
    { value: 'article', label: 'Article' },
    { value: 'rapport', label: 'Rapport' },
    { value: 'conference', label: 'Conférence' },
    { value: 'these', label: 'Thèse' },
    { value: 'autre', label: 'Autre' },
];

function toDateInput(value: string | null | undefined) {
    if (!value) return '';
    return value.slice(0, 10);
}

export default function PublicationForm({
    publication,
    nextOrder,
}: {
    publication: Publication | null;
    nextOrder: number;
}) {
    const isEdit = Boolean(publication);
    const { data, setData, post, processing, errors, transform } = useForm({
        title: publication?.title ?? '',
        type: publication?.type ?? 'article',
        description: publication?.description ?? '',
        published_at: toDateInput(publication?.published_at),
        order: publication?.order ?? nextOrder,
        is_featured: publication?.is_featured ?? false,
        is_active: publication?.is_active ?? true,
        file: null as File | null,
        ...(isEdit ? { _method: 'put' } : {}),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        transform((form) => {
            const payload: Record<string, unknown> = { ...form };
            if (!form.file) delete payload.file;
            return payload;
        });
        if (isEdit && publication) {
            post(route('admin.publications.update', publication.id), {
                forceFormData: true,
            });
        } else {
            post(route('admin.publications.store'), { forceFormData: true });
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouvelle publication'} />
            <AdminFormShell
                title={isEdit ? 'Modifier' : 'Ajouter une publication'}
                backHref={route('admin.publications.index')}
            >
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <AdminFormSection title="Contenu" icon={<FileText className="h-4 w-4 text-crict-blue" />}>
                            <AdminField label="Titre" required>
                                <input
                                    value={data.title}
                                    onChange={(e) => setData('title', e.target.value)}
                                    className={adminInputClass()}
                                />
                                {errors.title && (
                                    <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                )}
                            </AdminField>
                            <AdminField label="Résumé / description">
                                <RichTextEditor
                                    value={data.description}
                                    onChange={(v) => setData('description', v)}
                                />
                            </AdminField>
                            <AdminField label="Fichier (PDF, Word, TXT…)">
                                <input
                                    type="file"
                                    accept=".pdf,.doc,.docx,.txt,.odt,.rtf"
                                    onChange={(e) => setData('file', e.target.files?.[0] ?? null)}
                                    className="w-full text-sm"
                                />
                                {publication?.file_url && (
                                    <p className="mt-1 text-xs text-gray-500">
                                        Fichier actuel : {publication.file_url}
                                    </p>
                                )}
                            </AdminField>
                        </AdminFormSection>
                        <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
                            <AdminField label="Type" required>
                                <select
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className={adminInputClass()}
                                >
                                    {types.map((t) => (
                                        <option key={t.value} value={t.value}>
                                            {t.label}
                                        </option>
                                    ))}
                                </select>
                            </AdminField>
                            <AdminField label="Date de publication">
                                <input
                                    type="date"
                                    value={data.published_at}
                                    onChange={(e) => setData('published_at', e.target.value)}
                                    className={adminInputClass()}
                                />
                            </AdminField>
                            <AdminField label="Ordre">
                                <input
                                    type="number"
                                    min={0}
                                    value={data.order}
                                    onChange={(e) =>
                                        setData('order', parseInt(e.target.value, 10) || 0)
                                    }
                                    className={adminInputClass()}
                                />
                            </AdminField>
                            <AdminToggle
                                id="is_featured"
                                label="En vedette"
                                checked={data.is_featured}
                                onChange={(c) => setData('is_featured', c)}
                            />
                            <AdminToggle
                                id="is_active"
                                label="Publication active"
                                checked={data.is_active}
                                onChange={(c) => setData('is_active', c)}
                            />
                        </AdminFormSection>
                    </AdminFormGrid>
                    <div className="mt-8 flex justify-end border-t pt-6">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
                        >
                            {processing ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Save className="h-4 w-4" />
                            )}
                            {isEdit ? 'Enregistrer' : 'Ajouter'}
                        </button>
                    </div>
                </form>
            </AdminFormShell>
        </AdminLayout>
    );
}
