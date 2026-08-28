import { Head, Link, usePage } from '@inertiajs/react';
import {
    Building2,
    FlaskConical,
    History,
    Newspaper,
    Plus,
    Users,
} from 'lucide-react';
import AdminLayout from '@/Layouts/AdminLayout';
import { AuditLog, NewsItem, PageProps } from '@/types';

interface Stats {
    news: number;
    departments: number;
    laboratories: number;
    team: number;
}

interface Props {
    stats: Stats;
    recentNews: NewsItem[];
    recentLogs: AuditLog[];
}

const statCards = [
    {
        key: 'news' as const,
        label: 'Actualités actives',
        icon: Newspaper,
        card: 'border-sky-200/80 bg-gradient-to-br from-sky-50 to-white',
        iconWrap: 'bg-sky-100 text-sky-600',
        value: 'text-sky-800',
    },
    {
        key: 'departments' as const,
        label: 'Départements actifs',
        icon: Building2,
        card: 'border-indigo-200/80 bg-gradient-to-br from-indigo-50 to-white',
        iconWrap: 'bg-indigo-100 text-indigo-600',
        value: 'text-indigo-800',
    },
    {
        key: 'laboratories' as const,
        label: 'Laboratoires',
        icon: FlaskConical,
        card: 'border-teal-200/80 bg-gradient-to-br from-teal-50 to-white',
        iconWrap: 'bg-teal-100 text-teal-600',
        value: 'text-teal-800',
    },
    {
        key: 'team' as const,
        label: 'Membres équipe',
        icon: Users,
        card: 'border-amber-200/80 bg-gradient-to-br from-amber-50 to-white',
        iconWrap: 'bg-amber-100 text-amber-600',
        value: 'text-amber-800',
    },
];

const quickActions = [
    {
        label: 'Nouvelle actualité',
        href: route('admin.news.create'),
        icon: Plus,
        card: 'border-sky-200 bg-sky-50/70 hover:border-sky-400 hover:bg-sky-100',
        iconClass: 'text-sky-600',
    },
    {
        label: 'Ajouter département',
        href: route('admin.departments.create'),
        icon: Building2,
        card: 'border-indigo-200 bg-indigo-50/70 hover:border-indigo-400 hover:bg-indigo-100',
        iconClass: 'text-indigo-600',
    },
    {
        label: 'Ajouter laboratoire',
        href: route('admin.laboratories.create'),
        icon: FlaskConical,
        card: 'border-teal-200 bg-teal-50/70 hover:border-teal-400 hover:bg-teal-100',
        iconClass: 'text-teal-600',
    },
    {
        label: "Journal d'audit",
        href: route('admin.audit.index'),
        icon: History,
        card: 'border-amber-200 bg-amber-50/70 hover:border-amber-400 hover:bg-amber-100',
        iconClass: 'text-amber-600',
    },
];

const actionLabels: Record<string, string> = {
    created: 'créé',
    updated: 'modifié',
    deleted: 'supprimé',
};

function formatDate(value: string | null) {
    if (!value) return '—';
    return new Date(value).toLocaleDateString('fr-FR');
}

export default function Dashboard({ stats, recentNews, recentLogs }: Props) {
    const { auth } = usePage<PageProps>().props;
    const firstName = auth.user?.name?.split(' ')[0] ?? 'Admin';

    return (
        <AdminLayout>
            <Head title="Tableau de bord" />

            <div className="mb-8">
                <h2 className="text-2xl font-bold text-gray-800">
                    Bonjour, {firstName}
                </h2>
                <p className="mt-1 text-sm text-gray-500">
                    Vue d'ensemble de l'essentiel — le détail se gère module par module.
                </p>
            </div>

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {quickActions.map(({ label, href, icon: Icon, card, iconClass }) => (
                    <Link
                        key={label}
                        href={href}
                        className={`flex items-center gap-3 rounded-xl border px-4 py-3.5 text-sm font-semibold text-gray-700 shadow-card transition ${card}`}
                    >
                        <Icon className={`h-4 w-4 shrink-0 ${iconClass}`} />
                        {label}
                    </Link>
                ))}
            </div>

            <div className="mb-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {statCards.map(({ key, label, icon: Icon, card, iconWrap, value }) => (
                    <div
                        key={key}
                        className={`rounded-xl border px-5 py-4 shadow-card ${card}`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-xs font-semibold uppercase tracking-wide text-gray-500">
                                    {label}
                                </p>
                                <p className={`mt-1 text-3xl font-bold ${value}`}>{stats[key]}</p>
                            </div>
                            <div
                                className={`flex h-11 w-11 items-center justify-center rounded-xl ${iconWrap}`}
                            >
                                <Icon className="h-5 w-5" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-card">
                    <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
                        <h3 className="font-bold text-gray-800">Dernières actualités</h3>
                        <Link
                            href={route('admin.news.index')}
                            className="text-sm font-semibold text-crict-blue hover:underline"
                        >
                            Voir tout
                        </Link>
                    </div>
                    {recentNews.length === 0 ? (
                        <p className="py-6 text-center text-sm text-gray-500">
                            Aucune actualité pour le moment.
                        </p>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {recentNews.slice(0, 4).map((item) => (
                                <li key={item.id} className="flex items-center justify-between gap-3 py-3">
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-gray-800">
                                            {item.title}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {formatDate(item.published_at)}
                                        </p>
                                    </div>
                                    <span
                                        className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                                            item.is_active
                                                ? 'bg-emerald-100 text-emerald-700'
                                                : 'bg-gray-100 text-gray-500'
                                        }`}
                                    >
                                        {item.is_active ? 'Actif' : 'Inactif'}
                                    </span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>

                <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-card">
                    <div className="mb-4 flex items-center justify-between border-b border-gray-100 pb-3">
                        <h3 className="font-bold text-gray-800">Activité récente</h3>
                        <Link
                            href={route('admin.audit.index')}
                            className="text-sm font-semibold text-crict-blue hover:underline"
                        >
                            Voir tout
                        </Link>
                    </div>
                    {recentLogs.length === 0 ? (
                        <p className="py-6 text-center text-sm text-gray-500">
                            Aucune activité enregistrée.
                        </p>
                    ) : (
                        <ul className="divide-y divide-gray-100">
                            {recentLogs.slice(0, 5).map((log) => (
                                <li key={log.id} className="flex gap-3 py-3">
                                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-crict-blue-soft text-crict-blue">
                                        <History className="h-3.5 w-3.5" />
                                    </div>
                                    <div className="min-w-0">
                                        <p className="truncate text-sm text-gray-700">
                                            <span className="font-semibold">
                                                {log.user?.name ?? 'Système'}
                                            </span>{' '}
                                            — {actionLabels[log.action] ?? log.action}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {new Date(log.created_at).toLocaleString('fr-FR')}
                                        </p>
                                    </div>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
}
