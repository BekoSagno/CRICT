import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PageSection, Partner } from '@/types';

interface Props {
    section?: PageSection;
    partners: Partner[];
}

export default function PartnersSection({ section, partners }: Props) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);
    const offsetRef = useRef(0);

    const copies = partners.length < 5 ? 3 : 2;

    const loopItems = useMemo(() => {
        if (partners.length === 0) return [];
        return Array.from({ length: copies }, () => partners).flat();
    }, [partners, copies]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track || partners.length === 0) return;

        let frame = 0;
        const speed = 0.55;

        const tick = () => {
            if (!paused && track) {
                offsetRef.current -= speed;
                const halfWidth = track.scrollWidth / copies;
                if (Math.abs(offsetRef.current) >= halfWidth) {
                    offsetRef.current = 0;
                }
                track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
            }
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [partners.length, paused, copies]);

    const nudge = (direction: 'left' | 'right') => {
        const track = trackRef.current;
        if (!track) return;
        const step = 220;
        offsetRef.current += direction === 'left' ? step : -step;
        const halfWidth = track.scrollWidth / copies;
        if (Math.abs(offsetRef.current) >= halfWidth) {
            offsetRef.current = 0;
        }
        if (offsetRef.current > 0) {
            offsetRef.current = -halfWidth + offsetRef.current;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    };

    if (partners.length === 0) return null;

    return (
        <section id="partners" className="section-soft section-pad">
            <div className="mx-auto mb-10 max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="max-w-3xl">
                        <h2 className="display-title mb-3">
                            {section?.title || 'Nos partenaires'}
                        </h2>
                        <p className="body-copy">
                            {section?.subtitle || 'Institutions et collaborateurs'}
                        </p>
                    </div>
                    <div className="mt-6 flex gap-2">
                        <button
                            type="button"
                            onClick={() => nudge('left')}
                            className="rounded-full border border-crict-border bg-white p-2.5 text-crict-blue transition hover:border-crict-blue hover:shadow-soft"
                            aria-label="Défiler à gauche"
                        >
                            <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                            type="button"
                            onClick={() => nudge('right')}
                            className="rounded-full border border-crict-border bg-white p-2.5 text-crict-blue transition hover:border-crict-blue hover:shadow-soft"
                            aria-label="Défiler à droite"
                        >
                            <ChevronRight className="h-5 w-5" />
                        </button>
                    </div>
                </motion.div>
            </div>

            <div
                className="relative overflow-hidden"
                onMouseEnter={() => setPaused(true)}
                onMouseLeave={() => setPaused(false)}
                onTouchStart={() => setPaused(true)}
                onTouchEnd={() => setPaused(false)}
            >
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent md:w-20" />
                <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent md:w-20" />

                <div
                    ref={trackRef}
                    className="flex w-max items-center gap-5 will-change-transform px-6"
                    style={{ transform: 'translate3d(0,0,0)' }}
                >
                    {loopItems.map((partner, index) => {
                        const inner = (
                            <>
                                {partner.logo_url ? (
                                    <img
                                        src={partner.logo_url}
                                        alt={partner.name}
                                        className="max-h-14 max-w-[140px] object-contain"
                                        loading="lazy"
                                    />
                                ) : (
                                    <span className="font-display text-base font-extrabold uppercase tracking-wide text-crict-black md:text-lg">
                                        {partner.name}
                                    </span>
                                )}
                            </>
                        );

                        const className =
                            'card-accent flex h-24 w-[180px] shrink-0 items-center justify-center rounded-2xl border border-crict-border bg-white px-5 shadow-card transition hover:border-crict-blue hover:shadow-soft sm:w-[200px]';

                        return partner.website_url ? (
                            <a
                                key={`${partner.id}-${index}`}
                                href={partner.website_url}
                                target="_blank"
                                rel="noreferrer"
                                className={className}
                                title={partner.name}
                            >
                                {inner}
                            </a>
                        ) : (
                            <div
                                key={`${partner.id}-${index}`}
                                className={className}
                                title={partner.name}
                            >
                                {inner}
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
