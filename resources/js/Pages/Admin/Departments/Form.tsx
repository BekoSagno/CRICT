import { Head, useForm } from '@inertiajs/react';
import { Building2, ImageIcon, Loader2, Save, Settings2 } from 'lucide-react';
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
import { DepartmentListItem } from '@/types';

interface Props {
    department: DepartmentListItem | null;
    nextOrder: number;
}

export default function DepartmentForm({ department, nextOrder }: Props) {
    const isEdit = Boolean(department);
    const [preview, setPreview] = useState<string | null>(department?.image_url ?? null);

    const { data, setData, post, processing, errors, transform } = useForm({
        name: department?.name ?? '',
        description: department?.description ?? '',
        order: department?.order ?? nextOrder,
        is_active: department?.is_active ?? true,
        image: null as File | null,
        ...(isEdit ? { _method: 'put' } : {}),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        transform((form) => {
            const payload: Record<string, unknown> = { ...form };
            if (!form.image) {
                delete payload.image;
            }
            return payload;
        });
        if (isEdit && department) {
            post(route('admin.departments.update', department.id), {
                forceFormData: true,
            });
        } else {
            post(route('admin.departments.store'), { forceFormData: true });
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau département'} />

            <AdminFormShell
                title={isEdit ? 'Modifier' : 'Ajouter un département'}
                backHref={route('admin.departments.index')}
            >
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <div className="space-y-5">
                            <AdminFormSection
                                title="Informations"
                                icon={<Building2 className="h-4 w-4 text-crict-blue" />}
                            >
                                <AdminField label="Nom du département" required>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="Ex. Informatique et Cybersécurité"
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                    )}
                                </AdminField>

                                <AdminField
                                    label="Description"
                                    hint="Objectifs et présentation du département"
                                >
                                    <RichTextEditor
                                        value={data.description}
                                        onChange={(value) => setData('description', value)}
                                    />
                                    {errors.description && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.description}
                                        </p>
                                    )}
                                </AdminField>
                            </AdminFormSection>
                        </div>

                        <div className="space-y-5">
                            <AdminFormSection
                                title="Image"
                                icon={<ImageIcon className="h-4 w-4 text-crict-blue" />}
                            >
                                <label className="relative flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-gray-300 px-4 py-8 transition hover:border-crict-blue hover:bg-crict-blue-soft/30">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 opacity-0"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0] ?? null;
                                            setData('image', file);
                                            if (file) setPreview(URL.createObjectURL(file));
                                        }}
                                    />
                                    {preview ? (
                                        <img
                                            src={preview}
                                            alt=""
                                            className="mb-3 max-h-36 rounded-lg object-cover"
                                        />
                                    ) : (
                                        <ImageIcon className="mb-3 h-10 w-10 text-crict-blue" />
                                    )}
                                    <p className="text-sm font-semibold text-gray-700">
                                        {preview ? 'Changer l’image' : 'Uploader une image'}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">JPG, PNG — max 5 Mo</p>
                                </label>
                                {errors.image && (
                                    <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                )}
                            </AdminFormSection>

                            <AdminFormSection
                                title="Paramètres"
                                icon={<Settings2 className="h-4 w-4 text-crict-blue" />}
                            >
                                <AdminField
                                    label="Ordre d'affichage"
                                    hint="Plus petit = affiché en premier sur le site"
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

                                <AdminToggle
                                    id="is_active"
                                    label="Département actif"
                                    hint="Visible sur le site public"
                                    checked={data.is_active}
                                    onChange={(checked) => setData('is_active', checked)}
                                />
                            </AdminFormSection>
                        </div>
                    </AdminFormGrid>

                    <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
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
