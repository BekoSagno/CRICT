import { usePage } from '@inertiajs/react';
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react';
import { PropsWithChildren, useEffect, useRef, useState } from 'react';
import CrictLogo from '@/Components/CrictLogo';
import { goToSection } from '@/lib/sectionTransition';

type NavChild = { href: string; label: string; external?: boolean };

type NavItem = {
    href: string;
    label: string;
    children?: NavChild[];
};

const DEFAULT_RDV_URL = 'https://ent.crict.edu.gn/modules/rendezvous_dg/public.php';

function NavDropdown({ item }: { item: NavItem }) {
    const [open, setOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const onDoc = (e: MouseEvent) => {
            if (ref.current && !ref.current.contains(e.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', onDoc);
        return () => document.removeEventListener('mousedown', onDoc);
    }, []);

    const linkClass =
        'inline-flex h-10 items-center whitespace-nowrap rounded-lg px-2.5 text-base font-bold leading-none text-crict-blue transition hover:bg-crict-blue-soft hover:text-crict-blue-dark md:h-11';

    if (!item.children?.length) {
        return (
            <a href={item.href} className={linkClass}>
                {item.label}
            </a>
        );
    }

    return (
        <div
            ref={ref}
            className="relative flex items-center"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >
            <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className={`gap-1 ${linkClass}`}
                aria-expanded={open}
            >
                {item.label}
                <ChevronDown
                    className={`h-4 w-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
                />
            </button>

            {open && (
                <div className="absolute left-0 top-full z-50 min-w-[260px] pt-1">
                    <div className="overflow-hidden rounded-2xl border border-crict-border bg-white py-2 shadow-lift">
                        {item.children.map((child) => (
                            <a
                                key={child.href + child.label}
                                href={child.href}
                                target={child.external ? '_blank' : undefined}
                                rel={child.external ? 'noreferrer' : undefined}
                                onClick={() => setOpen(false)}
                                className="block px-4 py-2.5 text-base font-medium text-crict-black transition hover:bg-crict-blue-soft hover:text-crict-blue"
                            >
                                {child.label}
                            </a>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

export default function PublicLayout({ children }: PropsWithChildren) {
    const [open, setOpen] = useState(false);
    const [mobileOpen, setMobileOpen] = useState<string | null>(null);
    const { navDepartments, siteHeader } = usePage().props as {
        navDepartments?: { id: number; name: string }[];
        siteHeader?: { title: string | null; meta_data: Record<string, unknown> | null };
    };

    const rdvUrl =
        (siteHeader?.meta_data?.rdv_url as string | undefined) ?? DEFAULT_RDV_URL;

    useEffect(() => {
        const onClick = (e: MouseEvent) => {
            const link = (e.target as HTMLElement).closest('a[href^="#"]');
            if (!link) return;
            const href = link.getAttribute('href');
            if (!href || href.length < 2) return;
            e.preventDefault();
            setOpen(false);
            void goToSection(href);
        };
        document.addEventListener('click', onClick);
        return () => document.removeEventListener('click', onClick);
    }, []);

    const navItems: NavItem[] = [
        {
            href: '#director',
            label: 'Qui sommes-nous',
            children: [
                { href: '#director', label: 'Mot du Directeur Général' },
                { href: '#about', label: 'Présentation' },
                { href: '#team', label: 'Équipe' },
                { href: '#organigramme', label: 'Organigramme' },
                { href: '#departments', label: 'Départements' },
                { href: '#partners', label: 'Partenaires' },
                { href: '#contact', label: 'Nous contacter' },
                {
                    href: rdvUrl,
                    label: 'Prendre rendez-vous',
                    external: true,
                },
            ],
        },
        {
            href: '#expertise',
            label: 'Nos Axes de Recherches',
        },
        {
            href: '#projects',
            label: 'Projets',
            children: [
                { href: '#projects-realise', label: 'Projets réalisés' },
                { href: '#projects-en_cours', label: 'Projets en cours' },
                { href: '#projects-perspectives', label: 'Projets en perspectives' },
            ],
        },
        {
            href: '#documents',
            label: 'Textes',
            children: [
                { href: '#documents-decret', label: 'Décrets' },
                { href: '#documents-arrete', label: 'Arrêtés' },
                { href: '#documents-note_service', label: 'Notes de service' },
                { href: '#documents-decision', label: 'Décisions' },
                { href: '#documents-reglement_interieur', label: 'Règlement intérieur' },
                { href: '#documents-code_ethique', label: 'Code d’éthique et de déontologie' },
                { href: '#documents-manuel_qualite', label: 'Manuel qualité' },
                { href: '#documents-charte_recherche', label: 'Charte de la recherche' },
            ],
        },
        { href: '#publications', label: 'Publications' },
        { href: '#news', label: 'Actualités' },
    ];

    return (
        <div className="min-h-screen bg-white text-crict-black selection:bg-crict-blue selection:text-white">
            <header className="fixed inset-x-0 top-0 z-50 border-b border-crict-border/80 bg-[#f8f9fa] shadow-sm">
                <div className="mx-auto flex h-[7.5rem] max-w-[90rem] items-center justify-between gap-4 px-4 sm:px-6">
                    <a
                        href="#hero"
                        className="group flex shrink-0 items-center gap-3 h-[100px]"
                    >
                        <CrictLogo
                            size="header"
                            className="transition duration-300 group-hover:scale-[1.02]"
                        />
                        
                    </a>

                    <nav className="hidden min-w-0 flex-1 items-center justify-end gap-0.5 lg:flex">
                        {navItems.map((item) => (
                            <NavDropdown key={item.label} item={item} />
                        ))}
                    </nav>

                    <button
                        type="button"
                        className="rounded-lg border border-crict-blue/20 p-2 text-crict-blue lg:hidden"
                        onClick={() => setOpen((v) => !v)}
                        aria-label="Menu"
                    >
                        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>

                {open && (
                    <div className="max-h-[80vh] overflow-y-auto border-t border-crict-border/80 bg-[#f8f9fa] px-4 py-4 lg:hidden">
                        <div className="flex flex-col gap-1">
                            {navItems.map((item) => {
                                const hasChildren = Boolean(item.children?.length);
                                const expanded = mobileOpen === item.label;

                                return (
                                    <div key={item.label}>
                                        {hasChildren ? (
                                            <>
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setMobileOpen(expanded ? null : item.label)
                                                    }
                                                    className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-base font-semibold text-crict-blue hover:bg-crict-blue-soft hover:text-crict-blue-dark"
                                                >
                                                    {item.label}
                                                    <ChevronDown
                                                        className={`h-5 w-5 transition ${
                                                            expanded ? 'rotate-180' : ''
                                                        }`}
                                                    />
                                                </button>
                                                {expanded && (
                                                    <div className="mb-2 ml-3 flex flex-col gap-1 border-l-2 border-crict-blue/30 pl-3">
                                                        {item.children!.map((child) => (
                                                            <a
                                                                key={child.href + child.label}
                                                                href={child.href}
                                                                target={
                                                                    child.external
                                                                        ? '_blank'
                                                                        : undefined
                                                                }
                                                                rel={
                                                                    child.external
                                                                        ? 'noreferrer'
                                                                        : undefined
                                                                }
                                                                onClick={() => setOpen(false)}
                                                                className="rounded-lg px-3 py-2 text-sm font-medium text-crict-ink hover:bg-crict-blue-soft hover:text-crict-blue"
                                                            >
                                                                {child.label}
                                                            </a>
                                                        ))}
                                                    </div>
                                                )}
                                            </>
                                        ) : (
                                            <a
                                                href={item.href}
                                                onClick={() => setOpen(false)}
                                                className="block rounded-xl px-3 py-2.5 text-base font-semibold text-crict-blue hover:bg-crict-blue-soft hover:text-crict-blue-dark"
                                            >
                                                {item.label}
                                            </a>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                )}
            </header>

            <main>{children}</main>

            <div className="fixed bottom-6 right-5 z-40 flex flex-col gap-2.5 sm:bottom-8 sm:right-6">
                <button
                    type="button"
                    aria-label="Aller à l'accueil"
                    onClick={() => void goToSection('#hero')}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1120] text-white shadow-lift transition hover:bg-crict-blue sm:h-12 sm:w-12"
                >
                    <ChevronUp className="h-5 w-5" strokeWidth={2.5} />
                </button>
                <button
                    type="button"
                    aria-label="Aller au pied de page"
                    onClick={() => void goToSection('#footer')}
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1120] text-white shadow-lift transition hover:bg-crict-blue sm:h-12 sm:w-12"
                >
                    <ChevronDown className="h-5 w-5" strokeWidth={2.5} />
                </button>
            </div>

            <div id="section-transition" aria-hidden="true" />
        </div>
    );
}
