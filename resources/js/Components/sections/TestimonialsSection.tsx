import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { PageSection, Testimonial } from '@/types';

interface Props {
    section?: PageSection;
    testimonials: Testimonial[];
}

function initials(name: string) {
    return name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() ?? '')
        .join('');
}

export default function TestimonialsSection({ section, testimonials }: Props) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [paused, setPaused] = useState(false);
    const [activeId, setActiveId] = useState<number | null>(
        testimonials[0]?.id ?? null
    );
    const offsetRef = useRef(0);

    const copies = testimonials.length < 4 ? 3 : 2;

    const loopItems = useMemo(() => {
        if (testimonials.length === 0) return [];
        return Array.from({ length: copies }, () => testimonials).flat();
    }, [testimonials, copies]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track || testimonials.length === 0) return;

        let frame = 0;
        const speed = 0.5;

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
    }, [testimonials.length, paused, copies]);

    const nudge = (direction: 'left' | 'right') => {
        const track = trackRef.current;
        if (!track) return;
        const step = 380;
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

    if (testimonials.length === 0) return null;

    return (
        <section id="testimonials" className="section-soft section-pad !px-0">
            <div className="mx-auto mb-10 max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 28 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.55 }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="max-w-3xl">
                        <span className="mb-5 inline-flex items-center gap-2 rounded-xl bg-crict-blue-soft px-4 py-2 font-display text-sm font-bold uppercase tracking-[0.14em] text-crict-blue md:text-base">
                            <Quote className="h-4 w-4" aria-hidden />
                            Témoignages
                        </span>
                        <h2 className="display-title mb-4">
                            {section?.title || 'Ce que disent nos partenaires'}
                        </h2>
                        <p className="body-copy">
                            {section?.subtitle ||
                                'Découvrez les retours de ceux qui collaborent avec le CRICT'}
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
                    className="flex w-max items-stretch gap-5 will-change-transform px-6"
                    style={{ transform: 'translate3d(0,0,0)' }}
                >
                    {loopItems.map((item, index) => {
                        const isActive = item.id === activeId;
                        return (
                            <button
                                key={`${item.id}-${index}`}
                                type="button"
                                onClick={() => setActiveId(item.id)}
                                className={`card-accent flex w-[300px] shrink-0 flex-col rounded-[1.5rem] border bg-white p-7 text-left shadow-card transition duration-300 sm:w-[340px] md:p-8 ${
                                    isActive
                                        ? 'is-active border-crict-blue shadow-lift'
                                        : 'border-crict-border hover:border-crict-blue/35'
                                }`}
                                aria-pressed={isActive}
                            >
                                <span
                                    className={`mb-5 inline-flex h-11 w-11 items-center justify-center rounded-xl ${
                                        isActive
                                            ? 'bg-crict-blue text-white'
                                            : 'bg-crict-blue-soft text-crict-blue'
                                    }`}
                                >
                                    <Quote className="h-5 w-5" aria-hidden />
                                </span>

                                <p className="mb-6 line-clamp-5 flex-1 text-base font-medium leading-relaxed text-crict-ink md:text-lg">
                                    &ldquo;{item.content}&rdquo;
                                </p>

                                <div className="mt-auto border-t border-crict-border pt-5">
                                    <div className="flex items-center gap-3">
                                        <span
                                            className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-sm font-extrabold ${
                                                isActive
                                                    ? 'bg-crict-blue text-white ring-2 ring-crict-blue/30'
                                                    : 'bg-crict-blue-soft text-crict-blue'
                                            }`}
                                        >
                                            {initials(item.author_name)}
                                        </span>
                                        <div className="min-w-0">
                                            <p
                                                className={`truncate font-display text-base font-extrabold md:text-lg ${
                                                    isActive
                                                        ? 'text-crict-blue'
                                                        : 'text-crict-black'
                                                }`}
                                            >
                                                {item.author_name}
                                            </p>
                                            {item.author_role && (
                                                <p className="truncate text-sm font-semibold text-crict-muted md:text-base">
                                                    {item.author_role}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
