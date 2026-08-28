import { Head, useForm } from '@inertiajs/react';
import { FileText, ImageIcon, Loader2, Save, Settings2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AdminFormShell, {
    AdminField,
    AdminFormGrid,
    AdminFormSection,
    AdminToggle,
    adminInputClass,
} from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import AdminLayout from '@/Layouts/AdminLayout';
import { NewsItem } from '@/types';

interface Props {
    newsItem: NewsItem | null;
    nextOrder: number;
}

const categories = [
    { value: 'recherche', label: 'Recherche' },
    { value: 'evenement', label: 'Événement' },
    { value: 'partenariat', label: 'Partenariat' },
    { value: 'distinction', label: 'Distinction' },
    { value: 'autre', label: 'Autre' },
];

function toDateInput(value: string | null | undefined) {
    if (!value) return new Date().toISOString().slice(0, 10);
    return value.slice(0, 10);
}

export default function NewsForm({ newsItem, nextOrder }: Props) {
    const isEdit = Boolean(newsItem);
    const [preview, setPreview] = useState<string | null>(newsItem?.image_url ?? null);

    const { data, setData, post, processing, errors, transform } = useForm({
        title: newsItem?.title ?? '',
        excerpt: newsItem?.excerpt ?? '',
        content: newsItem?.content ?? '',
        category: newsItem?.category ?? 'recherche',
        published_at: toDateInput(newsItem?.published_at),
        order: newsItem?.order ?? nextOrder,
        is_featured: newsItem?.is_featured ?? false,
        is_active: newsItem?.is_active ?? true,
        image: null as File | null,
        ...(isEdit ? { _method: 'put' } : {}),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        transform((form) => {
            const payload: Record<string, unknown> = { ...form };
            if (!form.image) delete payload.image;
            return payload;
        });
        if (isEdit && newsItem) {
            post(route('admin.news.update', newsItem.id), {
                forceFormData: true,
            });
        } else {
            post(route('admin.news.store'), { forceFormData: true });
        }
    };

    const onImageChange = (file: File | null) => {
        setData('image', file);
        if (file) {
            setPreview(URL.createObjectURL(file));
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouvelle actualité'} />

            <AdminFormShell
                title={isEdit ? 'Modifier' : 'Ajouter une actualité'}
                backHref={route('admin.news.index')}
            >
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <div className="space-y-5">
                            <AdminFormSection title="Contenu de l'actualité" icon={<FileText className="h-4 w-4 text-crict-blue" />}>
                                <AdminField label="Titre" required>
                                    <input
                                        type="text"
                                        value={data.title}
                                        onChange={(e) => setData('title', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="Titre de l'actualité"
                                    />
                                    {errors.title && (
                                        <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                                    )}
                                </AdminField>

                                <AdminField
                                    label="Extrait (résumé court)"
                                    hint="Environ 150–200 caractères — affiché dans les listes et carrousels"
                                >
                                    <textarea
                                        value={data.excerpt}
                                        onChange={(e) => setData('excerpt', e.target.value)}
                                        rows={3}
                                        className={adminInputClass()}
                                        placeholder="Court résumé qui donne envie d'en savoir plus…"
                                    />
                                    {errors.excerpt && (
                                        <p className="mt-1 text-sm text-red-600">{errors.excerpt}</p>
                                    )}
                                </AdminField>

                                <AdminField
                                    label="Contenu complet"
                                    hint="Coller depuis Word : tableaux, listes et mise en forme conservés"
                                >
                                    <RichTextEditor
                                        value={data.content}
                                        onChange={(value) => setData('content', value)}
                                    />
                                    {errors.content && (
                                        <p className="mt-1 text-sm text-red-600">{errors.content}</p>
                                    )}
                                </AdminField>
                            </AdminFormSection>
                        </div>

                        <div className="space-y-5">
                            <AdminFormSection title="Image de couverture" icon={<ImageIcon className="h-4 w-4 text-crict-blue" />}>
                                <label className="relative flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-gray-300 bg-white px-4 py-8 transition hover:border-crict-blue hover:bg-crict-blue-soft/20">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 cursor-pointer opacity-0"
                                        onChange={(e) =>
                                            onImageChange(e.target.files?.[0] ?? null)
                                        }
                                    />
                                    {preview ? (
                                        <img
                                            src={preview}
                                            alt="Aperçu"
                                            className="mb-3 h-32 w-full rounded-lg object-cover"
                                        />
                                    ) : (
                                        <ImageIcon className="mb-3 h-10 w-10 text-crict-blue" />
                                    )}
                                    <p className="text-sm font-semibold text-gray-700">
                                        Cliquez pour uploader
                                    </p>
                                    <p className="mt-1 text-center text-xs text-gray-500">
                                        JPG, PNG — max 5 Mo · 1200×630 recommandé
                                    </p>
                                </label>
                                {errors.image && (
                                    <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                )}
                            </AdminFormSection>

                            <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
                                <AdminField label="Catégorie" required>
                                    <select
                                        value={data.category}
                                        onChange={(e) => setData('category', e.target.value)}
                                        className={adminInputClass()}
                                    >
                                        {categories.map((c) => (
                                            <option key={c.value} value={c.value}>
                                                {c.label}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.category && (
                                        <p className="mt-1 text-sm text-red-600">{errors.category}</p>
                                    )}
                                </AdminField>

                                <AdminField
                                    label="Date de publication"
                                    hint="Antidatage autorisé — choisissez une date passée si besoin"
                                >
                                    <input
                                        type="date"
                                        value={data.published_at}
                                        onChange={(e) => setData('published_at', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                    {errors.published_at && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.published_at}
                                        </p>
                                    )}
                                </AdminField>

                                <AdminField
                                    label="Ordre d'affichage"
                                    hint="Plus petit = affiché en premier (après les vedettes)"
                                >
                                    <input
                                        type="number"
                                        min={0}
                                        value={data.order}
                                        onChange={(e) =>
                                            setData('order', parseInt(e.target.value, 10) || 0)
                                        }
                                        className={adminInputClass()}
                                    />
                                    {errors.order && (
                                        <p className="mt-1 text-sm text-red-600">{errors.order}</p>
                                    )}
                                </AdminField>
                            </AdminFormSection>

                            <AdminFormSection title="Options">
                                <div className="space-y-3">
                                    <AdminToggle
                                        id="is_featured"
                                        label="Actualité en vedette"
                                        hint="Affichée en priorité sur le site"
                                        checked={data.is_featured}
                                        onChange={(checked) => setData('is_featured', checked)}
                                    />
                                    <AdminToggle
                                        id="is_active"
                                        label="Actualité active"
                                        hint="Visible sur le site public"
                                        checked={data.is_active}
                                        onChange={(checked) => setData('is_active', checked)}
                                    />
                                </div>
                            </AdminFormSection>
                        </div>
                    </AdminFormGrid>

                    <div className="mt-8 flex flex-wrap gap-3 border-t border-gray-100 pt-6">
                        <button
                            type="submit"
                            disabled={processing}
                            className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-6 py-3 text-sm font-semibold text-white shadow-soft disabled:opacity-60"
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
