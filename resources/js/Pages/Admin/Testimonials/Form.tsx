import { Head, useForm } from '@inertiajs/react';
import { Loader2, MessageSquareQuote, Save, Settings2 } from 'lucide-react';
import { FormEvent } from 'react';
import AdminFormShell, {
    AdminField,
    AdminFormGrid,
    AdminFormSection,
    AdminToggle,
    adminInputClass,
} from '@/Components/Admin/AdminForm';
import AdminLayout from '@/Layouts/AdminLayout';
import { Testimonial } from '@/types';

export default function TestimonialForm({
    testimonial,
    nextOrder,
}: {
    testimonial: Testimonial | null;
    nextOrder: number;
}) {
    const isEdit = Boolean(testimonial);
    const { data, setData, post, put, processing, errors } = useForm({
        author_name: testimonial?.author_name ?? '',
        author_role: testimonial?.author_role ?? '',
        content: testimonial?.content ?? '',
        order: testimonial?.order ?? nextOrder,
        is_active: testimonial?.is_active ?? true,
    });

    const submit = (e: FormEvent) => {
        e.preventDefault();
        if (isEdit && testimonial) put(route('admin.testimonials.update', testimonial.id));
        else post(route('admin.testimonials.store'));
    };

    return (
        <AdminLayout>
            <Head title={isEdit ? 'Modifier' : 'Nouveau témoignage'} />
            <AdminFormShell
                title={isEdit ? 'Modifier' : 'Ajouter un témoignage'}
                backHref={route('admin.testimonials.index')}
            >
                <form onSubmit={submit}>
                    <AdminFormGrid>
                        <AdminFormSection title="Témoignage" icon={<MessageSquareQuote className="h-4 w-4 text-crict-blue" />}>
                            <AdminField label="Nom de l'auteur" required>
                                <input
                                    value={data.author_name}
                                    onChange={(e) => setData('author_name', e.target.value)}
                                    className={adminInputClass()}
                                />
                                {errors.author_name && (
                                    <p className="mt-1 text-sm text-red-600">{errors.author_name}</p>
                                )}
                            </AdminField>
                            <AdminField label="Fonction / rôle">
                                <input
                                    value={data.author_role}
                                    onChange={(e) => setData('author_role', e.target.value)}
                                    className={adminInputClass()}
                                />
                            </AdminField>
                            <AdminField label="Contenu" required>
                                <textarea
                                    rows={5}
                                    value={data.content}
                                    onChange={(e) => setData('content', e.target.value)}
                                    className={adminInputClass()}
                                />
                                {errors.content && (
                                    <p className="mt-1 text-sm text-red-600">{errors.content}</p>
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
                            <AdminToggle
                                id="is_active"
                                label="Témoignage actif"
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
