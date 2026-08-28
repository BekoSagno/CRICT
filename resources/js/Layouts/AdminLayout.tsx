import { Link, usePage } from '@inertiajs/react';
import { ExternalLink, LogOut, Menu, X } from 'lucide-react';
import { PropsWithChildren, useMemo, useState } from 'react';
import CrictLogo from '@/Components/CrictLogo';
import {
    adminNavSections,
    isAdminNavActive,
    resolveAdminPageTitle,
} from '@/config/adminNavigation';
import { PageProps } from '@/types';

export default function AdminLayout({ children }: PropsWithChildren) {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { auth, flash } = usePage<PageProps>().props;
    const pathname = typeof window !== 'undefined' ? window.location.pathname : '';

    const pageTitle = useMemo(() => resolveAdminPageTitle(pathname), [pathname]);

    return (
        <div className="flex min-h-screen bg-[#f5f7fa] text-crict-ink">
            {sidebarOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/40 lg:hidden"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <aside
                className={`fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col bg-gradient-to-b from-crict-blue-dark to-crict-blue text-white shadow-xl transition-transform duration-300 lg:static lg:translate-x-0 ${
                    sidebarOpen ? 'translate-x-0' : '-translate-x-full'
                }`}
            >
                <div className="border-b border-white/10 px-6 py-6 text-center">
                    <div className="mb-3 flex justify-center">
                        <CrictLogo size="md" className="rounded-lg bg-white p-1" />
                    </div>
                    <p className="text-lg font-bold tracking-wide">CRICT</p>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-white/70">
                        Administration
                    </p>
                </div>

                <nav className="flex-1 overflow-y-auto px-3 py-4">
                    {adminNavSections.map((section) => (
                        <div key={section.title} className="mb-6">
                            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-white/50">
                                {section.title}
                            </p>
                            <div className="space-y-1">
                                {section.items.map((item) => {
                                    const Icon = item.icon;
                                    const isActive = isAdminNavActive(pathname, item);

                                    if (item.soon || item.href === '#') {
                                        return (
                                            <span
                                                key={item.key}
                                                className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-white/35"
                                            >
                                                <Icon className="h-4 w-4 shrink-0" />
                                                <span className="truncate">{item.name}</span>
                                                <span className="ml-auto shrink-0 text-[9px] uppercase tracking-wide">
                                                    Bientôt
                                                </span>
                                            </span>
                                        );
                                    }

                                    return (
                                        <Link
                                            key={item.key}
                                            href={item.href}
                                            className={`flex items-center gap-3 rounded-lg border-l-[3px] px-3 py-2.5 text-sm transition ${
                                                isActive
                                                    ? 'border-white bg-white/15 font-semibold'
                                                    : 'border-transparent text-white/90 hover:bg-white/10'
                                            }`}
                                        >
                                            <Icon className="h-4 w-4 shrink-0" />
                                            <span className="truncate">{item.name}</span>
                                        </Link>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </nav>

                <div className="border-t border-white/10 p-4">
                    <div className="mb-4 flex items-center gap-3 px-2">
                        <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-white/20 bg-white/10 text-sm font-bold">
                            {(auth.user?.name?.[0] ?? 'A').toUpperCase()}
                        </div>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-semibold">{auth.user?.name}</p>
                            <p className="truncate text-xs text-white/60">{auth.user?.email}</p>
                        </div>
                    </div>
                    <Link
                        href={route('logout')}
                        method="post"
                        as="button"
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-4 py-2.5 text-sm font-medium transition hover:bg-white/20"
                    >
                        <LogOut className="h-4 w-4" />
                        Déconnexion
                    </Link>
                </div>
            </aside>

            <div className="flex min-w-0 flex-1 flex-col">
                <header className="sticky top-0 z-30 flex h-[70px] items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
                    <div className="flex items-center gap-4">
                        <button
                            type="button"
                            className="text-gray-500 lg:hidden"
                            onClick={() => setSidebarOpen(true)}
                        >
                            <Menu className="h-6 w-6" />
                        </button>
                        <button
                            type="button"
                            className="hidden text-gray-500 lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        >
                            <X className="h-6 w-6" />
                        </button>
                        <h1 className="text-xl font-bold text-crict-blue md:text-2xl">{pageTitle}</h1>
                    </div>
                    <Link
                        href="/"
                        target="_blank"
                        className="inline-flex items-center gap-2 rounded-full border border-crict-blue/20 bg-crict-blue-soft px-4 py-2 text-sm font-semibold text-crict-blue transition hover:bg-crict-blue/10"
                    >
                        Voir le site
                        <ExternalLink className="h-4 w-4" />
                    </Link>
                </header>

                <main className="flex-1 p-6 md:p-8">
                    {flash?.success && (
                        <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800">
                            {flash.success}
                        </div>
                    )}
                    {children}
                </main>
            </div>
        </div>
    );
}
