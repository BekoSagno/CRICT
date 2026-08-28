import { PropsWithChildren, ReactNode } from 'react';
import { Link } from '@inertiajs/react';
import { ArrowLeft } from 'lucide-react';

interface Props extends PropsWithChildren {
    title: string;
    backHref?: string;
    actions?: ReactNode;
}

export default function AdminFormShell({ title, backHref, actions, children }: Props) {
    return (
        <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-card">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-gray-100 px-6 py-5 md:px-8">
                <div>
                    <h2 className="text-xl font-bold text-crict-blue md:text-2xl">{title}</h2>
                </div>
                <div className="flex items-center gap-3">
                    {actions}
                    {backHref && (
                        <Link
                            href={backHref}
                            className="inline-flex items-center gap-2 rounded-lg bg-gray-400 px-4 py-2 text-sm font-semibold text-white transition hover:bg-gray-500"
                        >
                            <ArrowLeft className="h-4 w-4" />
                            Retour
                        </Link>
                    )}
                </div>
            </div>
            <div className="p-6 md:p-8">{children}</div>
        </div>
    );
}

interface ToggleProps {
    id: string;
    label: string;
    hint?: string;
    checked: boolean;
    onChange: (checked: boolean) => void;
}

export function AdminToggle({ id, label, hint, checked, onChange }: ToggleProps) {
    return (
        <label
            htmlFor={id}
            className="flex cursor-pointer items-start gap-3 rounded-lg border-2 border-gray-200 bg-white p-3 transition hover:border-crict-blue/40 hover:bg-crict-blue-soft/30"
        >
            <input
                id={id}
                type="checkbox"
                checked={checked}
                onChange={(e) => onChange(e.target.checked)}
                className="mt-0.5 h-5 w-5 rounded border-gray-300 text-crict-blue focus:ring-crict-blue"
            />
            <span>
                <span className="block text-sm font-semibold text-crict-ink">{label}</span>
                {hint && <span className="mt-0.5 block text-xs text-crict-muted">{hint}</span>}
            </span>
        </label>
    );
}

interface FieldProps {
    label: string;
    required?: boolean;
    hint?: string;
    children: ReactNode;
}

export function AdminField({ label, required, hint, children }: FieldProps) {
    return (
        <div className="mb-5 last:mb-0">
            <label className="mb-2 block text-sm font-semibold text-gray-700">
                {label}
                {required && <span className="ml-1 text-red-500">*</span>}
            </label>
            {children}
            {hint && <p className="mt-1.5 text-xs text-gray-500">{hint}</p>}
        </div>
    );
}

export function adminInputClass() {
    return 'w-full rounded-lg border-2 border-gray-200 px-4 py-3 text-sm transition focus:border-crict-blue focus:outline-none focus:ring-4 focus:ring-crict-blue/10';
}

export function AdminFormGrid({ children }: PropsWithChildren) {
    return (
        <div className="grid gap-8 xl:grid-cols-[minmax(0,2fr)_minmax(280px,1fr)]">{children}</div>
    );
}

export function AdminFormSection({
    title,
    icon,
    children,
}: PropsWithChildren<{ title: string; icon?: ReactNode }>) {
    return (
        <div className="rounded-xl border border-gray-200 bg-gray-50 p-5 md:p-6">
            <h3 className="mb-4 flex items-center gap-2 text-base font-semibold text-gray-800">
                {icon}
                {title}
            </h3>
            {children}
        </div>
    );
}
