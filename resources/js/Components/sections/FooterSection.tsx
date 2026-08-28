import { Mail, MapPin, Phone } from 'lucide-react';
import { stripHtml } from '@/lib/html';
import { PageSection } from '@/types';

const DEFAULT_RDV_URL = 'https://ent.crict.edu.gn/modules/rendezvous_dg/public.php';

function FacebookIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
        </svg>
    );
}

function LinkedInIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
        </svg>
    );
}

function XIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.74l7.73-8.835L1.254 2.25H8.08l4.253 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
        </svg>
    );
}

function TikTokIcon({ className }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.3a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.27 8.27 0 0 0 4.76 1.5V6.78a4.84 4.84 0 0 1-1-.09z" />
        </svg>
    );
}

const quickLinks = [
    { href: '#director', label: 'Qui sommes-nous' },
    { href: '#departments', label: 'Départements' },
    { href: '#news', label: 'Actualités' },
];

interface Props {
    section?: PageSection;
    rdvUrl?: string;
}

export default function FooterSection({ section, rdvUrl }: Props) {
    const meta = section?.meta_data ?? {};
    const rendezVousUrl = rdvUrl || (meta.rdv_url as string | undefined) || DEFAULT_RDV_URL;

    const socials = [
        { href: meta.facebook_url as string | undefined, label: 'Facebook', Icon: FacebookIcon },
        { href: meta.twitter_url as string | undefined, label: 'X', Icon: XIcon },
        { href: meta.linkedin_url as string | undefined, label: 'LinkedIn', Icon: LinkedInIcon },
        { href: meta.tiktok_url as string | undefined, label: 'TikTok', Icon: TikTokIcon },
    ];

    const serviceLinks = [
        { href: '#projects-realise', label: 'Projets' },
        { href: '#documents-decret', label: 'Textes & documents' },
        { href: '#publications', label: 'Publications' },
    ];

    const linkClass =
        'text-sm text-white transition hover:text-crict-blue active:text-crict-blue focus-visible:text-crict-blue';
    const contactLinkClass =
        'text-sm text-white transition hover:text-crict-blue active:text-crict-blue focus-visible:text-crict-blue';
    const headingClass =
        'mb-5 font-display text-base font-bold uppercase tracking-[0.12em] text-white md:text-lg';

    return (
        <footer id="footer" className="bg-[#0B1120] text-white">
            <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                <div>
                    <a href="#hero" className="mb-5 inline-flex overflow-hidden rounded-md">
                        <img src="/logo_footer.png" alt="Logo CRICT" className="h-[110px] w-auto" />
                    </a>
                    <p className="max-w-xs text-sm leading-relaxed !text-slate-300">
                        {section?.subtitle ||
                            "Pôle d'excellence dédié à l'innovation numérique, la recherche scientifique et la sécurité des systèmes d'information."}
                    </p>
                    <div className="mt-6 flex gap-2.5">
                        {socials.map(({ href, label, Icon }) => {
                            const className =
                                'inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-crict-blue';

                            if (href) {
                                return (
                                    <a
                                        key={label}
                                        href={href}
                                        target="_blank"
                                        rel="noreferrer"
                                        aria-label={label}
                                        className={className}
                                    >
                                        <Icon className="h-4 w-4" />
                                    </a>
                                );
                            }

                            return (
                                <span
                                    key={label}
                                    aria-label={label}
                                    className={`${className} cursor-default opacity-70`}
                                >
                                    <Icon className="h-4 w-4" />
                                </span>
                            );
                        })}
                    </div>
                </div>

                <div>
                    <p className={headingClass}>Liens rapides</p>
                    <nav className="flex flex-col gap-2.5">
                        {quickLinks.map((item) => (
                            <a key={item.href} href={item.href} className={linkClass}>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div>
                    <p className={headingClass}>Services</p>
                    <nav className="flex flex-col gap-2.5">
                        {serviceLinks.map((item) => (
                            <a key={item.label} href={item.href} className={linkClass}>
                                {item.label}
                            </a>
                        ))}
                    </nav>
                </div>

                <div>
                    <p className={headingClass}>Contact</p>
                    <div className="mb-6 space-y-3">
                        <a
                            href="#contact"
                            className={`flex items-start gap-2.5 ${contactLinkClass}`}
                        >
                            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-crict-blue" />
                            {(meta.address as string) || 'Dixinn, Conakry, République de Guinée'}
                        </a>
                        <a
                            href={`tel:${((meta.phone as string) || '(+224) 612 186 456').replace(/\s/g, '')}`}
                            className={`flex items-center gap-2.5 ${contactLinkClass}`}
                        >
                            <Phone className="h-4 w-4 shrink-0 text-crict-blue" />
                            {(meta.phone as string) || '(+224) 612 186 456'}
                        </a>
                        <a
                            href={`mailto:${(meta.email as string) || 'contact@crict.edu.gn'}`}
                            className={`flex items-center gap-2.5 ${contactLinkClass}`}
                        >
                            <Mail className="h-4 w-4 shrink-0 text-crict-blue" />
                            {(meta.email as string) || 'contact@crict.edu.gn'}
                        </a>
                    </div>

                    <div className="rounded-2xl border border-white/10 bg-[#161D2F] p-5">
                        <p className="mb-1 font-display text-lg font-bold !text-white md:text-xl">
                            Restez informé
                        </p>
                        <p className="mb-4 text-sm leading-relaxed !text-slate-300">
                            Recevez nos dernières actualités et prenez rendez-vous avec la
                            Direction Générale.
                        </p>
                        <a
                            href={rendezVousUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex w-full items-center justify-center rounded-xl bg-crict-blue px-4 py-2.5 text-sm font-bold text-white transition hover:bg-crict-blue-dark"
                        >
                            Prendre rendez-vous
                        </a>
                    </div>
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto flex max-w-7xl flex-nowrap items-center justify-center gap-0 overflow-x-auto px-4 py-8">
                    {[
                        { src: '/logo_footer.png', alt: 'Logo CRICT' },
                        { src: '/logo_mesrs.png', alt: 'Logo MESRS' },
                        { src: '/Branding_footer.png', alt: 'Branding Guinée' },
                        { src: '/simandou.png', alt: 'Logo Simandou' },
                        { src: '/simandou_academinq.png', alt: 'Logo Simandou Academy' },
                    ].map((logo, index) => (
                        <div
                            key={logo.src}
                            className={`flex shrink items-center justify-center px-3 sm:px-4 ${
                                index > 0 ? 'border-l border-white/20' : ''
                            }`}
                        >
                            <img
                                src={logo.src}
                                alt={logo.alt}
                                className="h-10 w-auto max-w-[140px] object-contain sm:h-12 md:h-14"
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className="border-t border-white/10">
                <div className="mx-auto max-w-7xl px-6 py-5">
                    <p className="text-xs !text-slate-400">
                        {stripHtml(section?.content) ||
                            '© 2026 CRICT. Tous droits réservés.'}
                    </p>
                </div>
            </div>
        </footer>
    );
}
