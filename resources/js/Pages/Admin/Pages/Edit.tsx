import { Head, Link, useForm } from '@inertiajs/react';
import { ArrowLeft, ExternalLink, ImageIcon, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { FormEvent, useState } from 'react';
import {
    AdminField,
    AdminFormGrid,
    AdminFormSection,
    adminInputClass,
} from '@/Components/Admin/AdminForm';
import RichTextEditor from '@/Components/Admin/RichTextEditor';
import AdminLayout from '@/Layouts/AdminLayout';
import { PageSection } from '@/types';

interface DomainItem {
    name: string;
    description: string;
    icon: string;
}

interface PageMetaData {
    mission: string;
    vision: string;
    role: string;
    cta_primary: string;
    cta_secondary: string;
    rdv_url: string;
    rdv_label: string;
    expertise_eyebrow: string;
    expertise_title: string;
    expertise_subtitle: string;
    phone: string;
    email: string;
    address: string;
    hours: string;
    hours_label: string;
    email_label: string;
    phone_label: string;
    facebook_url: string;
    twitter_url: string;
    linkedin_url: string;
    tiktok_url: string;
    domains: DomainItem[];
}

interface PageFormData {
    title: string;
    subtitle: string;
    content: string;
    meta_data: PageMetaData;
    image: File | null;
    _method: 'put';
}

interface CrudLink {
    route: string;
    label: string;
}

interface Props {
    section: PageSection;
    pageLabel: string;
    sectionKey: string;
    domainIcons: Record<string, string>;
    crudLinks: CrudLink[];
}

const pageHints: Record<string, string> = {
    hero: 'Le mot « CRICT » en grand reste fixe. Titre, slogan et les 2 boutons sont affichés sur le site.',
    director_word:
        'Disposition du site : photo à gauche, texte à droite. Renseignez le nom, le rôle, la citation et le portrait.',
    header:
        'Le logo (fichier logo_circt.png) et le menu ne sont pas éditables ici. Seul le lien « Prendre rendez-vous » est dynamique.',
    footer:
        'Pied de page en 4 colonnes. Les liens Rapides / Services sont fixes. Coordonnées, accroche, copyright et réseaux sociaux sont éditables.',
    content_tabs:
        'Titre et sous-titre de la section « Nos Recherches » (onglets Projets, Textes & documents, Publications).',
    contact: 'Ces informations alimentent la section Contact du site public.',
};

function metaString(section: PageSection, key: string, fallback = '') {
    const v = section.meta_data?.[key];
    return typeof v === 'string' ? v : fallback;
}

function metaDomains(section: PageSection): DomainItem[] {
    const raw = section.meta_data?.domains;
    if (!Array.isArray(raw)) return [];
    return raw.map((item) => {
        if (typeof item === 'string') {
            return { name: item, description: '', icon: 'shield' };
        }
        const o = item as Record<string, string>;
        return {
            name: o.name ?? '',
            description: o.description ?? '',
            icon: o.icon ?? 'shield',
        };
    });
}

export default function PageEdit({
    section,
    pageLabel,
    sectionKey,
    domainIcons,
    crudLinks = [],
}: Props) {
    const domains = metaDomains(section);
    const [imagePreview, setImagePreview] = useState<string | null>(section.media_url ?? null);

    const { data, setData, post, processing, errors, transform } = useForm<PageFormData>({
        title: section.title ?? '',
        subtitle: section.subtitle ?? '',
        content: section.content ?? '',
        image: null,
        _method: 'put',
        meta_data: {
            mission: metaString(section, 'mission'),
            vision: metaString(section, 'vision'),
            role: metaString(section, 'role'),
            cta_primary: metaString(section, 'cta_primary', metaString(section, 'cta', 'Découvrir le CRICT')),
            cta_secondary: metaString(section, 'cta_secondary', 'Explorer nos recherches'),
            rdv_url: metaString(
                section,
                'rdv_url',
                'https://ent.crict.edu.gn/modules/rendezvous_dg/public.php',
            ),
            rdv_label: metaString(
                section,
                'rdv_label',
                'Prendre rendez-vous avec la Direction Générale',
            ),
            expertise_eyebrow: metaString(section, 'expertise_eyebrow', 'Expertise'),
            expertise_title: metaString(section, 'expertise_title', "Domaines d'expertise"),
            expertise_subtitle: metaString(
                section,
                'expertise_subtitle',
                "Quatre piliers scientifiques qui structurent la recherche et l'innovation du CRICT.",
            ),
            phone: metaString(section, 'phone'),
            email: metaString(section, 'email'),
            address: metaString(section, 'address'),
            hours: metaString(section, 'hours'),
            hours_label: metaString(section, 'hours_label'),
            email_label: metaString(section, 'email_label'),
            phone_label: metaString(section, 'phone_label'),
            facebook_url: metaString(section, 'facebook_url'),
            twitter_url: metaString(section, 'twitter_url'),
            linkedin_url: metaString(section, 'linkedin_url'),
            tiktok_url: metaString(section, 'tiktok_url'),
            domains: domains.length
                ? domains
                : [{ name: '', description: '', icon: 'shield' }],
        },
    });

    const meta = data.meta_data;
    const domainList = meta.domains;
    const hint = pageHints[sectionKey];
    const showTitle = !['header', 'footer'].includes(sectionKey);
    const showSubtitle = sectionKey !== 'header' && sectionKey !== 'hero';
    const showRichText = [
        'hero',
        'director_word',
        'about',
        'departments',
        'team',
        'partners',
        'news',
        'testimonials',
    ].includes(sectionKey);

    const titleLabel =
        sectionKey === 'hero'
            ? 'Titre (sous le mot CRICT)'
            : sectionKey === 'content_tabs'
              ? 'Titre de la section'
              : sectionKey === 'director_word'
                ? 'Titre de la section'
                : 'Titre';

    const subtitleLabel =
        sectionKey === 'director_word'
            ? 'Nom du directeur'
            : sectionKey === 'footer'
              ? 'Phrase d’accroche (sous le logo)'
              : sectionKey === 'content_tabs'
                ? 'Sous-titre'
                : 'Sous-titre / sur-titre';

    const setMeta = <K extends keyof PageMetaData>(key: K, value: PageMetaData[K]) => {
        setData('meta_data', { ...meta, [key]: value });
    };
    const updateDomain = (index: number, field: keyof DomainItem, value: string) => {
        const next = [...domainList];
        next[index] = { ...next[index], [field]: value };
        setMeta('domains', next);
    };

    const addDomain = () => setMeta('domains', [...domainList, { name: '', description: '', icon: 'shield' }]);

    const removeDomain = (index: number) =>
        setMeta(
            'domains',
            domainList.filter((_, i) => i !== index),
        );

    const submit = (e: FormEvent) => {
        e.preventDefault();
        transform((form) => {
            const payload: Record<string, unknown> = { ...form };
            if (!form.image) {
                delete payload.image;
            }
            return payload;
        });
        post(route('admin.pages.update', sectionKey), { forceFormData: true });
    };

    return (
        <AdminLayout>
            <Head title="Modifier" />

            <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
                <div>
                    <p className="text-sm font-medium text-gray-500">Page du site</p>
                    <h2 className="text-2xl font-bold text-gray-800">{pageLabel}</h2>
                    {hint && <p className="mt-2 max-w-2xl text-sm text-gray-500">{hint}</p>}
                </div>
                <div className="flex flex-wrap gap-3">
                    {crudLinks.map((link) => (
                        <Link
                            key={link.route}
                            href={route(link.route)}
                            className="inline-flex items-center gap-2 rounded-lg border-2 border-crict-blue px-4 py-2.5 text-sm font-semibold text-crict-blue"
                        >
                            <ExternalLink className="h-4 w-4" />
                            {link.label}
                        </Link>
                    ))}
                    <Link
                        href={route('admin.pages.index')}
                        className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700"
                    >
                        <ArrowLeft className="h-4 w-4" />
                        Retour
                    </Link>
                </div>
            </div>

            <form onSubmit={submit} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
                <AdminFormGrid>
                    <div className="space-y-5 p-6 md:p-8">
                        {(showTitle || showSubtitle || showRichText || sectionKey === 'footer') && (
                            <AdminFormSection title="Contenu principal">
                                {showTitle && (
                                    <AdminField
                                        label={titleLabel}
                                        hint={
                                            sectionKey === 'content_tabs'
                                                ? 'Affiché en grand au-dessus des onglets (ex. Nos Recherches).'
                                                : undefined
                                        }
                                    >
                                        <input
                                            value={data.title}
                                            onChange={(e) => setData('title', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                )}
                                {showSubtitle && (
                                    <AdminField label={subtitleLabel}>
                                        <input
                                            value={data.subtitle}
                                            onChange={(e) => setData('subtitle', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                )}
                                {showRichText && (
                                    <AdminField
                                        label={sectionKey === 'hero' ? 'Slogan / texte' : 'Texte / contenu'}
                                    >
                                        <RichTextEditor
                                            value={data.content}
                                            onChange={(v) => setData('content', v)}
                                        />
                                    </AdminField>
                                )}
                                {sectionKey === 'footer' && (
                                    <AdminField label="Copyright / texte bas de page">
                                        <input
                                            value={data.content}
                                            onChange={(e) => setData('content', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                )}
                            </AdminFormSection>
                        )}

                        {sectionKey === 'hero' && (
                            <AdminFormSection title="Boutons d'action">
                                <AdminField
                                    label="Bouton principal"
                                    hint="Lien vers la section À propos."
                                >
                                    <input
                                        value={String(meta.cta_primary ?? '')}
                                        onChange={(e) => setMeta('cta_primary', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="Découvrir le CRICT"
                                    />
                                </AdminField>
                                <AdminField
                                    label="Bouton secondaire"
                                    hint="Lien vers la section Nos Recherches."
                                >
                                    <input
                                        value={String(meta.cta_secondary ?? '')}
                                        onChange={(e) => setMeta('cta_secondary', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="Explorer nos recherches"
                                    />
                                </AdminField>
                            </AdminFormSection>
                        )}

                        {sectionKey === 'director_word' && (
                            <AdminField label="Rôle affiché">
                                <input
                                    value={String(meta.role ?? '')}
                                    onChange={(e) => setMeta('role', e.target.value)}
                                    className={adminInputClass()}
                                />
                            </AdminField>
                        )}

                        {sectionKey === 'about' && (
                            <>
                                <AdminFormSection title="Mission & vision">
                                    <AdminField label="Mission">
                                        <textarea
                                            rows={3}
                                            value={String(meta.mission ?? '')}
                                            onChange={(e) => setMeta('mission', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                    <AdminField label="Vision">
                                        <textarea
                                            rows={3}
                                            value={String(meta.vision ?? '')}
                                            onChange={(e) => setMeta('vision', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                </AdminFormSection>
                                <AdminFormSection title="Bloc domaines d'expertise">
                                    <AdminField label="Sur-titre">
                                        <input
                                            value={String(meta.expertise_eyebrow ?? '')}
                                            onChange={(e) => setMeta('expertise_eyebrow', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                    <AdminField label="Titre du bloc">
                                        <input
                                            value={String(meta.expertise_title ?? '')}
                                            onChange={(e) => setMeta('expertise_title', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                    <AdminField label="Introduction">
                                        <textarea
                                            rows={2}
                                            value={String(meta.expertise_subtitle ?? '')}
                                            onChange={(e) => setMeta('expertise_subtitle', e.target.value)}
                                            className={adminInputClass()}
                                        />
                                    </AdminField>
                                    <div className="space-y-4">
                                        {domainList.map((d, i) => (
                                            <div key={i} className="rounded-lg border border-gray-200 p-4">
                                                <div className="mb-3 flex items-center justify-between">
                                                    <span className="text-sm font-semibold text-gray-700">
                                                        Domaine {i + 1}
                                                    </span>
                                                    {domainList.length > 1 && (
                                                        <button
                                                            type="button"
                                                            onClick={() => removeDomain(i)}
                                                            className="text-red-500"
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </button>
                                                    )}
                                                </div>
                                                <input
                                                    placeholder="Nom"
                                                    value={d.name}
                                                    onChange={(e) => updateDomain(i, 'name', e.target.value)}
                                                    className={`${adminInputClass()} mb-2`}
                                                />
                                                <textarea
                                                    placeholder="Description"
                                                    rows={2}
                                                    value={d.description}
                                                    onChange={(e) =>
                                                        updateDomain(i, 'description', e.target.value)
                                                    }
                                                    className={`${adminInputClass()} mb-2`}
                                                />
                                                <select
                                                    value={d.icon}
                                                    onChange={(e) => updateDomain(i, 'icon', e.target.value)}
                                                    className={adminInputClass()}
                                                >
                                                    {Object.entries(domainIcons).map(([k, l]) => (
                                                        <option key={k} value={k}>
                                                            {l}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={addDomain}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-crict-blue"
                                        >
                                            <Plus className="h-4 w-4" /> Ajouter un domaine
                                        </button>
                                    </div>
                                </AdminFormSection>
                            </>
                        )}

                        {sectionKey === 'contact' && (
                            <AdminFormSection title="Coordonnées">
                                <AdminField label="Téléphone">
                                    <input
                                        value={meta.phone}
                                        onChange={(e) => setMeta('phone', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="E-mail">
                                    <input
                                        value={meta.email}
                                        onChange={(e) => setMeta('email', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Adresse">
                                    <input
                                        value={meta.address}
                                        onChange={(e) => setMeta('address', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Horaires">
                                    <input
                                        value={meta.hours}
                                        onChange={(e) => setMeta('hours', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Libellé téléphone">
                                    <input
                                        value={meta.phone_label}
                                        onChange={(e) => setMeta('phone_label', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Libellé e-mail">
                                    <input
                                        value={meta.email_label}
                                        onChange={(e) => setMeta('email_label', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Libellé horaires">
                                    <input
                                        value={meta.hours_label}
                                        onChange={(e) => setMeta('hours_label', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Libellé rendez-vous">
                                    <input
                                        value={meta.rdv_label}
                                        onChange={(e) => setMeta('rdv_label', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="URL prise de rendez-vous">
                                    <input
                                        value={meta.rdv_url}
                                        onChange={(e) => setMeta('rdv_url', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                            </AdminFormSection>
                        )}

                        {sectionKey === 'footer' && (
                            <AdminFormSection title="Coordonnées & réseaux">
                                <AdminField label="Téléphone">
                                    <input
                                        value={meta.phone}
                                        onChange={(e) => setMeta('phone', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="E-mail">
                                    <input
                                        value={meta.email}
                                        onChange={(e) => setMeta('email', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField label="Adresse">
                                    <input
                                        value={meta.address}
                                        onChange={(e) => setMeta('address', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                                <AdminField
                                    label="Facebook"
                                    hint="Laissez vide pour afficher l’icône sans lien."
                                >
                                    <input
                                        value={String(meta.facebook_url ?? '')}
                                        onChange={(e) => setMeta('facebook_url', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="https://"
                                    />
                                </AdminField>
                                <AdminField label="X (Twitter)">
                                    <input
                                        value={String(meta.twitter_url ?? '')}
                                        onChange={(e) => setMeta('twitter_url', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="https://"
                                    />
                                </AdminField>
                                <AdminField label="LinkedIn">
                                    <input
                                        value={String(meta.linkedin_url ?? '')}
                                        onChange={(e) => setMeta('linkedin_url', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="https://"
                                    />
                                </AdminField>
                                <AdminField label="TikTok">
                                    <input
                                        value={String(meta.tiktok_url ?? '')}
                                        onChange={(e) => setMeta('tiktok_url', e.target.value)}
                                        className={adminInputClass()}
                                        placeholder="https://"
                                    />
                                </AdminField>
                            </AdminFormSection>
                        )}
                    </div>

                    <div className="space-y-5 border-t border-gray-100 bg-gray-50/50 p-6 md:border-l md:border-t-0 md:p-8">
                        {sectionKey === 'header' && (
                            <AdminFormSection title="Lien du menu">
                                <AdminField
                                    label="URL prise de rendez-vous"
                                    hint="Utilisée dans le sous-menu « Qui sommes-nous »."
                                >
                                    <input
                                        value={String(meta.rdv_url ?? '')}
                                        onChange={(e) => setMeta('rdv_url', e.target.value)}
                                        className={adminInputClass()}
                                    />
                                </AdminField>
                            </AdminFormSection>
                        )}
                        {sectionKey === 'director_word' && (
                            <AdminFormSection title="Photo (à gauche)">
                                <label className="relative flex cursor-pointer flex-col items-center rounded-xl border-2 border-dashed border-gray-300 px-4 py-8 transition hover:border-crict-blue hover:bg-crict-blue-soft/30">
                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="absolute inset-0 opacity-0"
                                        onChange={(e) => {
                                            const file = e.target.files?.[0] ?? null;
                                            setData('image', file);
                                            if (file) {
                                                setImagePreview(URL.createObjectURL(file));
                                            }
                                        }}
                                    />
                                    {imagePreview ? (
                                        <img
                                            src={imagePreview}
                                            alt=""
                                            className="mb-3 max-h-48 w-full rounded-lg object-cover"
                                        />
                                    ) : (
                                        <ImageIcon className="mb-3 h-10 w-10 text-crict-blue" />
                                    )}
                                    <p className="text-sm font-semibold text-gray-700">
                                        {imagePreview ? 'Changer la photo' : 'Téléverser une photo'}
                                    </p>
                                    <p className="mt-1 text-xs text-gray-500">JPG, PNG — max 5 Mo</p>
                                </label>
                                {errors.image && (
                                    <p className="mt-1 text-sm text-red-600">{errors.image}</p>
                                )}
                            </AdminFormSection>
                        )}
                    </div>
                </AdminFormGrid>

                {errors.meta_data && (
                    <p className="px-6 text-sm text-red-600">{String(errors.meta_data)}</p>
                )}

                <div className="flex justify-end gap-3 border-t border-gray-100 px-6 py-5">
                    <Link
                        href={route('admin.pages.index')}
                        className="rounded-lg px-5 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-100"
                    >
                        Annuler
                    </Link>
                    <button
                        type="submit"
                        disabled={processing}
                        className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-6 py-3 text-sm font-semibold text-white disabled:opacity-60"
                    >
                        {processing ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        Enregistrer
                    </button>
                </div>
            </form>
        </AdminLayout>
    );
}
