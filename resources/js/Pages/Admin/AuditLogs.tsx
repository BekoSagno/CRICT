import { Calendar, Eye, History, ShieldCheck, User, X } from 'lucide-react';
import { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import { AuditLog } from '@/types';

interface PaginatedLogs {
    data: AuditLog[];
    total: number;
    current_page: number;
    last_page: number;
    links: { url: string | null; label: string; active: boolean }[];
}

interface Props {
    logs: PaginatedLogs;
}

export default function AuditLogsPage({ logs }: Props) {
    const [selected, setSelected] = useState<AuditLog | null>(null);

    return (
        <AdminLayout>
            <div className="space-y-8">
                <div>
                    <h1 className="flex items-center gap-3 text-2xl font-bold tracking-tight text-slate-100">
                        <History className="h-7 w-7 text-cyan-400" />
                        Journal d&apos;Audit & Traçabilité
                    </h1>
                    <p className="mt-1 text-sm text-slate-400">
                        Historique des modifications apportées au système.
                    </p>
                </div>

                <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-900">
                    <div className="flex items-center justify-between border-b border-slate-800 bg-slate-900/50 p-4">
                        <span className="text-sm font-medium text-slate-400">
                            Total d&apos;actions : {logs.total}
                        </span>
                        <div className="flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-400">
                            <ShieldCheck className="h-4 w-4" /> Traçabilité activée
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm text-slate-300">
                            <thead className="border-b border-slate-800 bg-slate-950 text-xs uppercase tracking-wider text-slate-400">
                                <tr>
                                    <th className="px-6 py-3.5">Utilisateur</th>
                                    <th className="px-6 py-3.5">Action</th>
                                    <th className="px-6 py-3.5">Cible</th>
                                    <th className="px-6 py-3.5">IP</th>
                                    <th className="px-6 py-3.5">Horodatage</th>
                                    <th className="px-6 py-3.5 text-right">Détails</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-800">
                                {logs.data.length === 0 && (
                                    <tr>
                                        <td
                                            colSpan={6}
                                            className="px-6 py-10 text-center text-slate-500"
                                        >
                                            Aucun log pour le moment. Modifiez une section pour
                                            générer une entrée.
                                        </td>
                                    </tr>
                                )}
                                {logs.data.map((log) => (
                                    <tr
                                        key={log.id}
                                        className="transition-colors hover:bg-slate-800/40"
                                    >
                                        <td className="px-6 py-4">
                                            <span className="flex items-center gap-2 font-medium text-slate-200">
                                                <User className="h-4 w-4 text-slate-500" />
                                                {log.user?.name || 'Système'}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span
                                                className={`rounded-md border px-2.5 py-1 text-xs font-semibold uppercase ${
                                                    log.action === 'updated'
                                                        ? 'border-amber-500/30 bg-amber-500/10 text-amber-400'
                                                        : log.action === 'created'
                                                          ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400'
                                                          : 'border-rose-500/30 bg-rose-500/10 text-rose-400'
                                                }`}
                                            >
                                                {log.action === 'updated'
                                                    ? 'modifié'
                                                    : log.action === 'created'
                                                      ? 'créé'
                                                      : log.action === 'deleted'
                                                        ? 'supprimé'
                                                        : log.action}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs text-slate-400">
                                            {log.model_type.split('\\').pop()} #{log.model_id}
                                        </td>
                                        <td className="px-6 py-4 font-mono text-xs text-slate-400">
                                            {log.ip_address || '—'}
                                        </td>
                                        <td className="px-6 py-4 text-xs text-slate-400">
                                            <span className="flex items-center gap-1.5">
                                                <Calendar className="h-3.5 w-3.5 text-slate-500" />
                                                {new Date(log.created_at).toLocaleString('fr-FR')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <button
                                                type="button"
                                                onClick={() => setSelected(log)}
                                                className="rounded p-1 text-cyan-400 transition-colors hover:bg-slate-800 hover:text-cyan-300"
                                            >
                                                <Eye className="h-4 w-4" />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {selected && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm">
                    <div className="max-h-[85vh] w-full max-w-3xl overflow-auto rounded-xl border border-slate-800 bg-slate-900 p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <h3 className="text-lg font-semibold text-slate-100">
                                Détail de l&apos;audit #{selected.id}
                            </h3>
                            <button
                                type="button"
                                onClick={() => setSelected(null)}
                                className="text-slate-400 hover:text-white"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>
                        <div className="grid gap-4 md:grid-cols-2">
                            <div>
                                <p className="mb-2 text-xs uppercase tracking-wide text-slate-500">
                                    Anciennes valeurs
                                </p>
                                <pre className="overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs text-rose-300">
                                    {JSON.stringify(selected.old_values, null, 2) || 'null'}
                                </pre>
                            </div>
                            <div>
                                <p className="mb-2 text-xs uppercase tracking-wide text-slate-500">
                                    Nouvelles valeurs
                                </p>
                                <pre className="overflow-auto rounded-lg border border-slate-800 bg-slate-950 p-4 text-xs text-emerald-300">
                                    {JSON.stringify(selected.new_values, null, 2) || 'null'}
                                </pre>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </AdminLayout>
    );
}
