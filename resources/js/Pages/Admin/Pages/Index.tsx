import { Head, Link } from '@inertiajs/react';
import { Edit, ExternalLink, FileText, Layers } from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { PageSection } from '@/types';

interface PageDef {
    key: string;
    label: string;
    description: string;
}

interface IntroDef extends PageDef {
    crud_route: string;
    crud_label: string;
    extra_links?: { route: string; label: string }[];
}

interface Props {
    editorialPages: PageDef[];
    sectionIntros: IntroDef[];
    sections: Record<string, PageSection>;
}

export default function PagesIndex({ editorialPages, sectionIntros, sections }: Props) {
    return (
        <AdminLayout>
            <Head title="Pages du site" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">Pages du site</h2>
                <p className="mt-1 text-sm text-gray-500">
                    Contenus du site public : accueil, mot du directeur, footer, intros des
                    sections. Les listes (projets, actualités…) se gèrent dans leurs modules.
                </p>
            </div>

            <section className="mb-10">
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
                    <FileText className="h-5 w-5 text-crict-blue" />
                    Pages éditoriales
                </h3>
                <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                    {editorialPages.map((page) => (
                        <PageCard
                            key={page.key}
                            page={page}
                            section={sections[page.key]}
                            editHref={route('admin.pages.edit', page.key)}
                        />
                    ))}
                </div>
            </section>

            <section>
                <h3 className="mb-4 flex items-center gap-2 text-lg font-bold text-gray-800">
                    <Layers className="h-5 w-5 text-crict-blue" />
                    Textes d&apos;intro des sections
                </h3>
                <p className="mb-4 text-sm text-gray-500">
                    Titres et paragraphes d&apos;introduction affichés au-dessus des listes. Les
                    éléments eux-mêmes se gèrent via les modules CRUD.
                </p>
                <div className="grid gap-4 md:grid-cols-2">
                    {sectionIntros.map((intro) => (
                        <div
                            key={intro.key}
                            className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-card"
                        >
                            <h4 className="font-bold text-gray-800">{intro.label}</h4>
                            <p className="mt-1 text-sm text-gray-500">{intro.description}</p>
                            {sections[intro.key]?.title && (
                                <p className="mt-3 line-clamp-2 text-sm text-gray-600">
                                    « {sections[intro.key].title} »
                                </p>
                            )}
                            <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-4">
                                <Link
                                    href={route('admin.pages.edit', intro.key)}
                                    className="inline-flex items-center gap-2 rounded-lg bg-sky-500 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-600"
                                >
                                    <Edit className="h-4 w-4" />
                                    Modifier l&apos;intro
                                </Link>
                                <Link
                                    href={route(intro.crud_route)}
                                    className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-crict-blue hover:text-crict-blue"
                                >
                                    <ExternalLink className="h-4 w-4" />
                                    {intro.crud_label}
                                </Link>
                                {(intro.extra_links ?? []).map((link) => (
                                    <Link
                                        key={link.route}
                                        href={route(link.route)}
                                        className="inline-flex items-center gap-2 rounded-lg border-2 border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:border-crict-blue hover:text-crict-blue"
                                    >
                                        <ExternalLink className="h-4 w-4" />
                                        {link.label}
                                    </Link>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </AdminLayout>
    );
}

function PageCard({
    page,
    section,
    editHref,
}: {
    page: PageDef;
    section?: PageSection;
    editHref: string;
}) {
    return (
        <div className="flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:shadow-lift">
            <h4 className="font-bold text-gray-800">{page.label}</h4>
            <p className="mt-1 text-sm text-gray-500">{page.description}</p>
            {section?.title && (
                <p className="mt-3 line-clamp-2 text-sm text-gray-600">« {section.title} »</p>
            )}
            <Link
                href={editHref}
                className="mt-4 inline-flex items-center gap-2 self-start rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-4 py-2 text-sm font-semibold text-white"
            >
                <Edit className="h-4 w-4" />
                Modifier
            </Link>
        </div>
    );
}
