import { Head, useForm } from '@inertiajs/react';
import { ImageIcon, Loader2, Save, Settings2, User } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AdminFormShell, { AdminField, AdminFormGrid, AdminFormSection, AdminToggle, adminInputClass } from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import AdminLayout from '@/Layouts/AdminLayout';
import { TeamMember } from '@/types';

interface Props { member: TeamMember | null; nextOrder: number; }

export default function TeamForm({ member, nextOrder }: Props) {
    const isEdit = Boolean(member);
    const [preview, setPreview] = useState<string | null>(member?.photo_url ?? null);
    const { data, setData, post, processing, errors, transform } = useForm({
        first_name: member?.first_name ?? '',
        last_name: member?.last_name ?? '',
        role: member?.role ?? '',
        bio: member?.bio ?? '',
        order: member?.order ?? nextOrder,
        is_active: member?.is_active ?? true,
        photo: null as File | null,
        ...(isEdit ? { _method: 'put' } : {}),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        transform((form) => {
            const payload: Record<string, unknown> = { ...form };
            if (!form.photo) delete payload.photo;
            return payload;
        });
        if (isEdit && member) {
            post(route('admin.team.update', member.id), { forceFormData: true });
        } else {
            post(route('admin.team.store'), { forceFormData: true });
        }
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau membre'} />
            <AdminFormShell title={isEdit ? 'Modifier' : 'Ajouter un membre'} backHref={route('admin.team.index')}>
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <AdminFormSection title="Identité" icon={<User className="h-4 w-4 text-crict-blue" />}>
                            <div className="grid gap-4 sm:grid-cols-2">
                                <AdminField label="Prénom" required>
                                    <input value={data.first_name} onChange={(e) => setData('first_name', e.target.value)} className={adminInputClass()} />
                                    {errors.first_name && <p className="mt-1 text-sm text-red-600">{errors.first_name}</p>}
                                </AdminField>
                                <AdminField label="Nom" required>
                                    <input value={data.last_name} onChange={(e) => setData('last_name', e.target.value)} className={adminInputClass()} />
                                    {errors.last_name && <p className="mt-1 text-sm text-red-600">{errors.last_name}</p>}
                                </AdminField>
                            </div>
                            <AdminField label="Poste / rôle" required>
                                <input value={data.role} onChange={(e) => setData('role', e.target.value)} className={adminInputClass()} />
                                {errors.role && <p className="mt-1 text-sm text-red-600">{errors.role}</p>}
                            </AdminField>
                            <AdminField label="Biographie">
                                <RichTextEditor value={data.bio} onChange={(v) => setData('bio', v)} />
                            </AdminField>
                        </AdminFormSection>
                        <div className="space-y-5">
                            <AdminFormSection title="Photo" icon={<ImageIcon className="h-4 w-4 text-crict-blue" />}>
                                <label className="relative flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-gray-300 px-4 py-8 hover:border-crict-blue">
                                    <input type="file" accept="image/*" className="absolute inset-0 cursor-pointer opacity-0" onChange={(e) => { const f = e.target.files?.[0] ?? null; setData('photo', f); if (f) setPreview(URL.createObjectURL(f)); }} />
                                    {preview ? <img src={preview} alt="" className="mb-3 h-24 w-24 rounded-full object-cover" /> : <ImageIcon className="mb-3 h-10 w-10 text-crict-blue" />}
                                    <p className="text-sm font-semibold text-gray-700">Uploader une photo</p>
                                </label>
                            </AdminFormSection>
                            <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
                                <AdminField label="Ordre"><input type="number" min={0} value={data.order} onChange={(e) => setData('order', parseInt(e.target.value, 10) || 0)} className={adminInputClass()} /></AdminField>
                                <AdminToggle id="is_active" label="Membre actif" checked={data.is_active} onChange={(c) => setData('is_active', c)} />
                            </AdminFormSection>
                        </div>
                    </AdminFormGrid>
                    <div className="mt-8 flex justify-end border-t pt-6">
                        <button type="submit" disabled={processing} className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-6 py-3 text-sm font-semibold text-white disabled:opacity-60">
                            {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                            {isEdit ? 'Enregistrer' : 'Ajouter'}
                        </button>
                    </div>
                </form>
            </AdminFormShell>
        </AdminLayout>
    );
}
