import {
    Building2,
    FileText,
    FlaskConical,
    Handshake,
    History,
    LayoutDashboard,
    MessageSquareQuote,
    Network,
    Newspaper,
    Projector,
    ScrollText,
    Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export interface AdminNavItem {
    key: string;
    name: string;
    href: string;
    icon: LucideIcon;
    soon?: boolean;
}

export interface AdminNavSection {
    title: string;
    items: AdminNavItem[];
}

export const adminNavSections: AdminNavSection[] = [
    {
        title: 'Principal',
        items: [
            { key: 'dashboard', name: 'Tableau de bord', href: '/dashboard', icon: LayoutDashboard },
        ],
    },
    {
        title: 'Contenu',
        items: [
            { key: 'departments', name: 'Départements', href: '/admin/departments', icon: Building2 },
            { key: 'laboratories', name: 'Laboratoires', href: '/admin/laboratories', icon: FlaskConical },
            { key: 'team', name: 'Équipe', href: '/admin/team', icon: Users },
        ],
    },
    {
        title: 'Recherches',
        items: [
            { key: 'projects', name: 'Projets', href: '/admin/projects', icon: Projector },
            {
                key: 'regulatory',
                name: 'Textes & documents',
                href: '/admin/regulatory-texts',
                icon: ScrollText,
            },
            { key: 'publications', name: 'Publications', href: '/admin/publications', icon: FileText },
        ],
    },
    {
        title: 'Site Web',
        items: [
            { key: 'pages', name: 'Pages du site', href: '/admin/pages', icon: FileText },
            { key: 'org-chart', name: 'Organigramme', href: '/admin/org-chart', icon: Network },
            { key: 'news', name: 'Actualités', href: '/admin/news', icon: Newspaper },
            { key: 'partners', name: 'Partenaires', href: '/admin/partners', icon: Handshake },
            { key: 'testimonials', name: 'Témoignages', href: '/admin/testimonials', icon: MessageSquareQuote },
        ],
    },
    {
        title: 'Paramètres',
        items: [
            { key: 'audit', name: 'Logs d\'activité', href: '/admin/audit-logs', icon: History },
        ],
    },
];

const routeTitles: Array<{ match: (path: string) => boolean; title: string }> = [
    { match: (p) => p.startsWith('/admin/departments/create'), title: 'Nouveau département' },
    { match: (p) => /\/admin\/departments\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/laboratories/create'), title: 'Nouveau laboratoire' },
    { match: (p) => /\/admin\/laboratories\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/team/create'), title: 'Nouveau membre' },
    { match: (p) => /\/admin\/team\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/partners/create'), title: 'Nouveau partenaire' },
    { match: (p) => /\/admin\/partners\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/projects/create'), title: 'Nouveau projet' },
    { match: (p) => /\/admin\/projects\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/publications/create'), title: 'Nouvelle publication' },
    { match: (p) => /\/admin\/publications\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/regulatory-texts/create'), title: 'Nouveau texte' },
    { match: (p) => /\/admin\/regulatory-texts\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/testimonials/create'), title: 'Nouveau témoignage' },
    { match: (p) => /\/admin\/testimonials\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/news/create'), title: 'Nouvelle actualité' },
    { match: (p) => /\/admin\/news\/\d+\/edit/.test(p), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/pages/') && p.endsWith('/edit'), title: 'Modifier' },
    { match: (p) => p.startsWith('/admin/org-chart/create'), title: 'Nouveau nœud organigramme' },
    { match: (p) => /\/admin\/org-chart\/\d+\/edit/.test(p), title: 'Modifier' },
];

const prefixKeys: Record<string, string> = {
    '/admin/departments': 'departments',
    '/admin/laboratories': 'laboratories',
    '/admin/team': 'team',
    '/admin/partners': 'partners',
    '/admin/projects': 'projects',
    '/admin/publications': 'publications',
    '/admin/regulatory-texts': 'regulatory',
    '/admin/testimonials': 'testimonials',
    '/admin/news': 'news',
    '/admin/pages': 'pages',
    '/admin/org-chart': 'org-chart',
    '/admin/audit-logs': 'audit',
};

export function resolveAdminPageTitle(pathname: string): string {
    for (const { match, title } of routeTitles) {
        if (match(pathname)) return title;
    }
    for (const section of adminNavSections) {
        const match = section.items.find((item) => item.href === pathname);
        if (match) return match.name;
    }
    return 'Administration CRICT';
}

export function isAdminNavActive(pathname: string, item: AdminNavItem): boolean {
    if (item.soon || item.href === '#') return false;
    if (pathname === item.href) return true;
    for (const [prefix, key] of Object.entries(prefixKeys)) {
        if (item.key === key && pathname.startsWith(prefix)) return true;
    }
    return false;
}
