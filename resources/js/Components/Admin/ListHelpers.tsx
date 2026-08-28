import { Link } from '@inertiajs/react';
import { Edit, Plus, Search, Trash2 } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { FormEvent } from 'react';

export function PageHeader({
    title,
    total,
    addHref,
    addLabel,
}: {
    title: string;
    total: number;
    addHref: string;
    addLabel: string;
}) {
    return (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
                <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
                <p className="text-sm text-gray-500">{total} élément(s)</p>
            </div>
            <Link
                href={addHref}
                className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-crict-blue to-crict-blue-mid px-5 py-3 text-sm font-semibold text-white shadow-soft"
            >
                <Plus className="h-4 w-4" />
                {addLabel}
            </Link>
        </div>
    );
}

export function FilterBar({
    onSubmit,
    search,
    setSearch,
    isActive,
    setIsActive,
}: {
    onSubmit: (e: FormEvent) => void;
    search: string;
    setSearch: (v: string) => void;
    isActive: string;
    setIsActive: (v: string) => void;
}) {
    return (
        <form
            onSubmit={onSubmit}
            className="mb-6 flex flex-wrap items-end gap-4 rounded-xl border border-gray-200 bg-white p-5 shadow-card"
        >
            <div className="min-w-[220px] flex-1">
                <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                    Recherche
                </label>
                <input
                    type="search"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm focus:border-crict-blue focus:outline-none"
                />
            </div>
            <div className="w-full sm:w-40">
                <label className="mb-1.5 block text-xs font-semibold uppercase text-gray-500">
                    Statut
                </label>
                <select
                    value={isActive}
                    onChange={(e) => setIsActive(e.target.value)}
                    className="w-full rounded-lg border-2 border-gray-200 px-4 py-2.5 text-sm"
                >
                    <option value="">Tous</option>
                    <option value="1">Actifs</option>
                    <option value="0">Inactifs</option>
                </select>
            </div>
            <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-lg bg-crict-blue px-5 py-2.5 text-sm font-semibold text-white"
            >
                <Search className="h-4 w-4" />
                Filtrer
            </button>
        </form>
    );
}

export function StatusBadge({ active }: { active: boolean }) {
    return (
        <span
            className={`rounded-full px-2.5 py-1 text-xs font-semibold ${
                active ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-500'
            }`}
        >
            {active ? 'Actif' : 'Inactif'}
        </span>
    );
}

export function ActionButtons({
    editHref,
    onDelete,
}: {
    editHref: string;
    onDelete: () => void;
}) {
    return (
        <div className="flex justify-end gap-2">
            <Link
                href={editHref}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-sky-500 text-white hover:bg-sky-600"
            >
                <Edit className="h-4 w-4" />
            </Link>
            <button
                type="button"
                onClick={onDelete}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-red-500 text-white hover:bg-red-600"
            >
                <Trash2 className="h-4 w-4" />
            </button>
        </div>
    );
}

export function Pagination({
    links,
}: {
    links: Array<{ url: string | null; label: string; active: boolean }>;
}) {
    if (links.length <= 3) return null;

    return (
        <div className="mt-8 flex flex-wrap justify-center gap-2">
            {links.map((link, i) =>
                link.url ? (
                    <Link
                        key={i}
                        href={link.url}
                        className={`rounded-lg px-4 py-2 text-sm font-medium ${
                            link.active
                                ? 'bg-crict-blue text-white'
                                : 'bg-white text-gray-700 hover:bg-crict-blue-soft'
                        }`}
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ) : (
                    <span
                        key={i}
                        className="rounded-lg px-4 py-2 text-sm text-gray-400"
                        dangerouslySetInnerHTML={{ __html: link.label }}
                    />
                ),
            )}
        </div>
    );
}

export function EmptyState({
    icon: Icon,
    message,
    addHref,
    addLabel,
}: {
    icon: LucideIcon;
    message: string;
    addHref: string;
    addLabel: string;
}) {
    return (
        <div className="rounded-2xl border border-gray-200 bg-white py-16 text-center shadow-card">
            <Icon className="mx-auto h-14 w-14 text-crict-blue/30" />
            <h3 className="mt-4 text-lg font-semibold text-gray-700">{message}</h3>
            <Link
                href={addHref}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-crict-blue px-5 py-3 text-sm font-semibold text-white"
            >
                <Plus className="h-4 w-4" />
                {addLabel}
            </Link>
        </div>
    );
}
