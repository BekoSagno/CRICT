import { Head, useForm } from '@inertiajs/react';
import { Handshake, ImageIcon, Loader2, Save, Settings2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import AdminFormShell, { AdminField, AdminFormGrid, AdminFormSection, AdminToggle, adminInputClass } from '@/Components/Admin/AdminForm';
import AdminLayout from '@/Layouts/AdminLayout';
import { Partner } from '@/types';

export default function PartnerForm({ partner, nextOrder }: { partner: Partner | null; nextOrder: number }) {
    const isEdit = Boolean(partner);
    const [preview, setPreview] = useState<string | null>(partner?.logo_url ?? null);
    const { data, setData, post, processing, errors, transform } = useForm({
        name: partner?.name ?? '',
        website_url: partner?.website_url ?? '',
        order: partner?.order ?? nextOrder,
        is_active: partner?.is_active ?? true,
        logo: null as File | null,
        ...(isEdit ? { _method: 'put' } : {}),
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        transform((form) => {
            const payload: Record<string, unknown> = { ...form };
            if (!form.logo) delete payload.logo;
            return payload;
        });
        if (isEdit && partner) post(route('admin.partners.update', partner.id), { forceFormData: true });
        else post(route('admin.partners.store'), { forceFormData: true });
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau partenaire'} />
            <AdminFormShell title={isEdit ? 'Modifier' : 'Ajouter un partenaire'} backHref={route('admin.partners.index')}>
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <AdminFormSection title="Informations" icon={<Handshake className="h-4 w-4 text-crict-blue" />}>
                            <AdminField label="Nom" required><input value={data.name} onChange={(e) => setData('name', e.target.value)} className={adminInputClass()} />{errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}</AdminField>
                            <AdminField label="Site web"><input type="url" value={data.website_url} onChange={(e) => setData('website_url', e.target.value)} className={adminInputClass()} placeholder="https://…" /></AdminField>
                        </AdminFormSection>
                        <div className="space-y-5">
                            <AdminFormSection title="Logo" icon={<ImageIcon className="h-4 w-4 text-crict-blue" />}>
                                <label className="relative flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-gray-300 px-4 py-8">
                                    <input type="file" accept="image/*" className="absolute inset-0 opacity-0" onChange={(e) => { const f = e.target.files?.[0] ?? null; setData('logo', f); if (f) setPreview(URL.createObjectURL(f)); }} />
                                    {preview ? <img src={preview} alt="" className="mb-3 max-h-24 object-contain" /> : <ImageIcon className="mb-3 h-10 w-10 text-crict-blue" />}
                                    <p className="text-sm font-semibold">Uploader le logo</p>
                                </label>
                            </AdminFormSection>
                            <AdminFormSection title="Paramètres" icon={<Settings2 className="h-4 w-4 text-crict-blue" />}>
                                <AdminField label="Ordre"><input type="number" min={0} value={data.order} onChange={(e) => setData('order', parseInt(e.target.value, 10) || 0)} className={adminInputClass()} /></AdminField>
                                <AdminToggle id="is_active" label="Partenaire actif" checked={data.is_active} onChange={(c) => setData('is_active', c)} />
                            </AdminFormSection>
                        </div>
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
