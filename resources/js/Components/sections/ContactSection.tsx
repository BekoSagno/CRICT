import { motion } from 'framer-motion';
import { CalendarCheck, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PageSection } from '@/types';

interface Props {
    section?: PageSection;
    rdvUrl?: string;
}

const DEFAULT_RDV_URL =
    'https://ent.crict.edu.gn/modules/rendezvous_dg/public.php';

export default function ContactSection({ section, rdvUrl: rdvUrlProp }: Props) {
    const meta = section?.meta_data ?? {};
    const rdvUrl =
        rdvUrlProp ||
        (meta.rdv_url as string | undefined) ||
        DEFAULT_RDV_URL;

    const blocks = [
        {
            icon: Phone,
            label:
                (meta.phone_label as string) ||
                'Vous avez une question ? Appelez-nous ou retrouvez-nous',
            detail: (
                <>
                    <a
                        href={`tel:${((meta.phone as string) || '').replace(/\s/g, '')}`}
                        className="font-bold text-crict-blue transition hover:text-crict-blue-dark"
                    >
                        {(meta.phone as string) || '(+224) 612 186 456'}
                    </a>
                    <span className="mt-1 block font-semibold text-crict-ink">
                        {(meta.address as string) || 'Dixinn, Conakry, République de Guinée'}
                    </span>
                </>
            ),
        },
        {
            icon: Clock,
            label: (meta.hours_label as string) || 'Nous sommes ouverts du lundi au vendredi',
            detail: (
                <span className="font-semibold text-crict-black">
                    {(meta.hours as string) || 'Lun - Ven : 08.00 - 17.00'}
                </span>
            ),
        },
        {
            icon: Mail,
            label: (meta.email_label as string) || 'Envoyez-nous un e-mail',
            detail: (
                <a
                    href={`mailto:${(meta.email as string) || 'contact@crict.edu.gn'}`}
                    className="break-all text-sm font-bold text-crict-blue transition hover:text-crict-blue-dark"
                >
                    {(meta.email as string) || 'contact@crict.edu.gn'}
                </a>
            ),
        },
        {
            icon: CalendarCheck,
            label:
                (meta.rdv_label as string) ||
                'Prendre rendez-vous avec la Direction Générale',
            detail: (
                <a
                    href={rdvUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 font-bold text-crict-blue transition hover:text-crict-blue-dark"
                >
                    Réserver un créneau
                    <span aria-hidden>→</span>
                </a>
            ),
        },
    ];

    return (
        <section id="contact" className="section-soft px-6 py-12 md:py-16">
            <div className="mx-auto max-w-7xl">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="display-title mb-10 text-center"
                >
                    {section?.title || 'Restons en contact'}
                </motion.h2>

                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {blocks.map((block, index) => {
                        const Icon = block.icon;
                        return (
                            <motion.div
                                key={block.label}
                                transition={{ delay: index * 0.18, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                                initial={{ opacity: 0, y: 64, scale: 0.92 }}
                                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                viewport={{ once: true, amount: 0.25 }}
                                whileHover={{ y: -10, scale: 1.03 }}
                                className="card-premium flex min-w-0 gap-4 p-6"
                            >
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-crict-blue-soft text-crict-blue">
                                    <Icon className="h-6 w-6" strokeWidth={2.25} />
                                </div>
                                <div className="min-w-0">
                                    <p className="mb-2 text-lg font-bold leading-snug text-crict-black">
                                        {block.label}
                                    </p>
                                    <div className="text-base font-semibold leading-relaxed">
                                        {block.detail}
                                    </div>
                                    {index === 0 && (
                                        <p className="mt-2 flex items-start gap-1.5 text-xs text-crict-muted md:hidden">
                                            <MapPin className="mt-0.5 h-3.5 w-3.5" />
                                            Localisation CRICT
                                        </p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
