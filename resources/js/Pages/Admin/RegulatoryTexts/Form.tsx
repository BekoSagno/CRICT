import { Head, useForm } from '@inertiajs/react';
import { Loader2, Save, ScrollText, Settings2 } from 'lucide-react';
import { FormEvent } from 'react';
import AdminFormShell, {
    AdminField,
    AdminFormGrid,
    AdminFormSection,
    adminInputClass,
} from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import { fileAccept } from '@/config/catalog';
import AdminLayout from '@/Layouts/AdminLayout';
import { RegulatoryText } from '@/types';

export default function RegulatoryTextForm({
    text,
    nextOrder,
    types,
    fileAccept: acceptFromServer,
}: {
    text: RegulatoryText | null;
    nextOrder: number;
    types: Record<string, string>;
    fileAccept?: string;
}) {
    const isEdit = Boolean(text);
    const { data, setData, post, processing, errors, transform } = useForm({
        title: text?.title ?? '',
        type: text?.type ?? 'decret',
        description: text?.description ?? '',
        order: text?.order ?? nextOrder,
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
        if (isEdit && text) {
            post(route('admin.regulatory-texts.update', text.id), {
                forceFormData: true,
            });
        } else {
            post(route('admin.regulatory-texts.store'), { forceFormData: true });
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau texte'} />
            <AdminFormShell
                title={isEdit ? 'Modifier' : 'Ajouter un texte ou document'}
                backHref={route('admin.regulatory-texts.index')}
            >
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <AdminFormSection title="Document" icon={<ScrollText className="h-4 w-4 text-crict-blue" />}>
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
                            <AdminField label="Type" required>
                                <select
                                    value={data.type}
                                    onChange={(e) => setData('type', e.target.value)}
                                    className={adminInputClass()}
                                >
                                    {Object.entries(types).map(([value, label]) => (
                                        <option key={value} value={value}>{label}</option>
                                    ))}
                                </select>
                                {errors.type && (
                                    <p className="mt-1 text-sm text-red-600">{errors.type}</p>
                                )}
                            </AdminField>
                            <AdminField label="Description">
                                <RichTextEditor
                                    value={data.description}
                                    onChange={(v) => setData('description', v)}
                                />
                            </AdminField>
                            <AdminField label="Fichier (PDF, Word, TXT…)">
                                <input
                                    type="file"
                                    accept={acceptFromServer || fileAccept}
                                    onChange={(e) => setData('file', e.target.files?.[0] ?? null)}
                                    className="w-full text-sm"
                                />
                                {text?.file_url && (
                                    <p className="mt-1 text-xs text-gray-500">Fichier actuel : {text.file_url}</p>
                                )}
                                {errors.file && (
                                    <p className="mt-1 text-sm text-red-600">{errors.file}</p>
                                )}
                            </AdminField>
                        </AdminFormSection>
                        <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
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
