import { Link } from '@inertiajs/react';
import { PropsWithChildren } from 'react';
import CrictLogo from '@/Components/CrictLogo';
import NetworkCanvas from '@/Components/NetworkCanvas';

interface Props extends PropsWithChildren {
    heading: string;
    subtitle?: string;
}

export default function AuthLayout({ heading, subtitle, children }: Props) {
    return (
        <div className="grid min-h-screen lg:grid-cols-2">
            <aside className="relative hidden overflow-hidden bg-[#070B14] lg:flex lg:flex-col lg:justify-between lg:p-12 xl:p-16">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(30,95,200,0.28),transparent_55%)]" />
                <NetworkCanvas theme="dark" />

                <div className="relative z-10">
                    <Link href="/" className="inline-flex items-center">
                        <CrictLogo
                            size="xl"
                            className="h-16 w-16 rounded-2xl bg-white p-1 shadow-soft"
                        />
                    </Link>
                </div>

                <div className="relative z-10 max-w-lg">
                    <p className="mb-4 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                        CRICT
                    </p>
                    <h1 className="max-w-3xl font-display text-lg font-semibold leading-snug text-white/95 sm:text-xl md:text-2xl md:leading-[1.25]">
                        Centre de Recherche en Informatique et Cyber-Technologie
                    </h1>
                    <p className="mt-6 text-sm font-medium leading-relaxed text-slate-300 md:text-base">
                        Espace d’administration réservé aux équipes du CRICT.
                    </p>
                </div>

                <p className="relative z-10 text-sm font-medium text-white/50">
                    Dixinn, Conakry
                </p>
            </aside>

            <main className="relative flex min-h-screen flex-col justify-center bg-crict-blue-soft px-5 py-10 sm:px-8">
                <div className="absolute inset-0 bg-mesh-light lg:hidden" />

                <div className="relative mx-auto w-full max-w-[440px]">
                    <Link
                        href="/"
                        className="mb-8 flex items-center gap-3 lg:hidden"
                    >
                        <CrictLogo size="lg" className="h-12 w-12 rounded-xl bg-white p-0.5 shadow-card" />
                        <span className="font-display text-2xl font-extrabold text-crict-blue">
                            CRICT
                        </span>
                    </Link>

                    <div className="rounded-[1.75rem] border border-crict-border bg-white p-7 shadow-lift sm:p-9">
                        <p className="eyebrow mb-3">Administration</p>
                        <h2 className="font-display text-2xl font-extrabold text-crict-black">
                            {heading}
                        </h2>
                        {subtitle && (
                            <p className="mt-2 text-base font-medium text-crict-muted">
                                {subtitle}
                            </p>
                        )}
                        <div className="mt-8">{children}</div>
                    </div>

                    <p className="mt-6 text-center text-sm font-semibold text-crict-muted">
                        <Link href="/" className="text-crict-blue transition hover:text-crict-blue-dark">
                            ← Retour au site public
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    );
}
