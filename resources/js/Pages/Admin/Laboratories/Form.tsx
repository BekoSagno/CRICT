import { Head, Link, useForm } from '@inertiajs/react';
import { AlertCircle, FlaskConical, Loader2, Save, Settings2 } from 'lucide-react';
import { FormEvent } from 'react';
import AdminFormShell, {
    AdminField,
    AdminFormGrid,
    AdminFormSection,
    adminInputClass,
} from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import AdminLayout from '@/Layouts/AdminLayout';
import { DepartmentOption, LaboratoryListItem } from '@/types';

interface Props {
    laboratory: LaboratoryListItem | null;
    departments: DepartmentOption[];
    nextOrder: number;
}

export default function LaboratoryForm({ laboratory, departments, nextOrder }: Props) {
    const isEdit = Boolean(laboratory);

    const { data, setData, post, put, processing, errors } = useForm({
        department_id: laboratory?.department_id?.toString() ?? '',
        name: laboratory?.name ?? '',
        description: laboratory?.description ?? '',
        head_person: laboratory?.head_person ?? '',
        order: laboratory?.order ?? nextOrder,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit && laboratory) {
            put(route('admin.laboratories.update', laboratory.id));
        } else {
            post(route('admin.laboratories.store'));
        }
    };

    const noDepartments = departments.length === 0;

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau laboratoire'} />

            <AdminFormShell
                title={isEdit ? 'Modifier' : 'Ajouter un laboratoire'}
                backHref={route('admin.laboratories.index')}
            >
                {noDepartments && (
                    <div className="mb-6 flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
                        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
                        <div>
                            <p className="font-semibold">Aucun département actif</p>
                            <p className="mt-1">
                                Créez d'abord un département avant d'ajouter un laboratoire.{' '}
                                <Link
                                    href={route('admin.departments.create')}
                                    className="font-semibold text-crict-blue underline"
                                >
                                    Ajouter un département
                                </Link>
                            </p>
                        </div>
                    </div>
                )}

                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <div className="space-y-5">
                            <AdminFormSection
                                title="Informations du laboratoire"
                                icon={<FlaskConical className="h-4 w-4 text-crict-blue" />}
                            >
                                <AdminField
                                    label="Département rattaché"
                                    required
                                    hint="Chaque laboratoire appartient à un département"
                                >
                                    <select
                                        value={data.department_id}
                                        onChange={(e) => setData('department_id', e.target.value)}
                                        className={adminInputClass()}
                                        disabled={noDepartments}
                                        required
                                    >
                                        <option value="">— Sélectionner un département —</option>
                                        {departments.map((d) => (
                                            <option key={d.id} value={d.id}>
                                                {d.name}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.department_id && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.department_id}
                                        </p>
                                    )}
                                </AdminField>

                                <AdminField label="Nom du laboratoire" required>
                                    <input
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className={adminInputClass()}
                                        disabled={noDepartments}
                                    />
                                    {errors.name && (
                                        <p className="mt-1 text-sm text-red-600">{errors.name}</p>
                                    )}
                                </AdminField>

                                <AdminField label="Responsable">
                                    <input
                                        type="text"
                                        value={data.head_person}
                                        onChange={(e) => setData('head_person', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="Nom du chef de laboratoire"
                                        disabled={noDepartments}
                                    />
                                    {errors.head_person && (
                                        <p className="mt-1 text-sm text-red-600">
                                            {errors.head_person}
                                        </p>
                                    )}
                                </AdminField>

                                <AdminField label="Description / missions">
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
                                title="Paramètres"
                                icon={<Settings2 className="h-4 w-4 text-crict-blue" />}
                            >
                                <AdminField label="Ordre d'affichage">
                                    <input
                                        type="number"
                                        min={0}
                                        value={data.order}
                                        onChange={(e) =>
                                            setData('order', parseInt(e.target.value, 10) || 0)
                                        }
                                        className={adminInputClass()}
                                        disabled={noDepartments}
                                    />
                                    {errors.order && (
                                        <p className="mt-1 text-sm text-red-600">{errors.order}</p>
                                    )}
                                </AdminField>
                            </AdminFormSection>
                        </div>
                    </AdminFormGrid>

                    <div className="mt-8 flex justify-end border-t border-gray-100 pt-6">
                        <button
                            type="submit"
                            disabled={processing || noDepartments}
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
