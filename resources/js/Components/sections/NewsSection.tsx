import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Calendar, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { stripHtml } from '@/lib/html';
import { NewsItem, PageSection } from '@/types';

interface Props {
    section?: PageSection;
    news: NewsItem[];
}

export default function NewsSection({ section, news }: Props) {
    const trackRef = useRef<HTMLDivElement>(null);
    const [selected, setSelected] = useState<NewsItem | null>(null);
    const [paused, setPaused] = useState(false);
    const offsetRef = useRef(0);

    const loopItems = useMemo(() => {
        if (news.length === 0) return [];
        const copies = news.length < 4 ? 3 : 2;
        return Array.from({ length: copies }, () => news).flat();
    }, [news]);

    useEffect(() => {
        const track = trackRef.current;
        if (!track || news.length === 0) return;

        let frame = 0;
        const speed = 0.6;

        const tick = () => {
            if (!paused && track) {
                offsetRef.current -= speed;
                const halfWidth = track.scrollWidth / (news.length < 4 ? 3 : 2);
                if (Math.abs(offsetRef.current) >= halfWidth) {
                    offsetRef.current = 0;
                }
                track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
            }
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [news.length, paused]);

    const nudge = (direction: 'left' | 'right') => {
        const track = trackRef.current;
        if (!track) return;
        const step = 360;
        offsetRef.current += direction === 'left' ? step : -step;
        const halfWidth = track.scrollWidth / (news.length < 4 ? 3 : 2);
        if (Math.abs(offsetRef.current) >= halfWidth) {
            offsetRef.current = 0;
        }
        if (offsetRef.current > 0) {
            offsetRef.current = -halfWidth + offsetRef.current;
        }
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    };

    return (
        <section id="news" className="section-alt py-12 md:py-16">
            <div className="mx-auto mb-10 max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className="flex flex-col items-center text-center"
                >
                    <div className="max-w-3xl">
                        <p className="eyebrow mb-3">{section?.subtitle}</p>
                        <h2 className="display-title mb-4">
                            {section?.title}
                        </h2>
                        <p className="body-copy">
                            {stripHtml(section?.content)}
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
                    className="flex w-max gap-5 will-change-transform px-6"
                    style={{ transform: 'translate3d(0,0,0)' }}
                >
                    {loopItems.map((item, index) => (
                        <article
                            key={`${item.id}-${index}`}
                            className="card-accent group relative h-[420px] w-[300px] shrink-0 overflow-hidden rounded-2xl border border-crict-border bg-white shadow-card hover-lift hover-glow transition hover:border-crict-blue sm:w-[340px]"
                        >
                            <div
                                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-125"
                                style={{
                                    backgroundImage: item.image_url
                                        ? `url(${item.image_url})`
                                        : 'linear-gradient(135deg, #1E5FC8, #E8F1FC)',
                                }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent" />

                            <div className="relative z-10 flex h-full flex-col justify-end p-6">
                                {item.category && (
                                    <span className="mb-3 w-fit rounded-full border border-white/30 bg-white/20 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white backdrop-blur">
                                        {item.category}
                                    </span>
                                )}
                                <h3 className="mb-2 text-xl font-bold leading-snug text-white">
                                    {item.title}
                                </h3>
                                <p className="mb-4 line-clamp-3 text-sm font-medium leading-relaxed text-white/90">
                                    {item.excerpt}
                                </p>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPaused(true);
                                        setSelected(item);
                                    }}
                                    className="hover-btn inline-flex w-fit items-center gap-2 rounded-lg bg-white px-4 py-2.5 text-sm font-bold text-crict-blue hover:bg-crict-blue-soft"
                                >
                                    En savoir plus <ArrowRight className="h-4 w-4" />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-crict-black/50 p-4 backdrop-blur-md"
                        onClick={() => {
                            setSelected(null);
                            setPaused(false);
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.3 }}
                            className="relative max-h-[90vh] w-full max-w-4xl overflow-hidden rounded-2xl border border-crict-border bg-white shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div
                                className="h-56 bg-cover bg-center sm:h-72"
                                style={{
                                    backgroundImage: selected.image_url
                                        ? `url(${selected.image_url})`
                                        : 'linear-gradient(135deg, #1E5FC8, #E8F1FC)',
                                }}
                            />
                            <button
                                type="button"
                                onClick={() => {
                                    setSelected(null);
                                    setPaused(false);
                                }}
                                className="absolute right-4 top-4 rounded-full border border-crict-border bg-white/90 p-2 text-crict-black backdrop-blur hover:text-crict-blue"
                            >
                                <X className="h-5 w-5" />
                            </button>
                            <div className="space-y-4 overflow-y-auto p-6 sm:p-8">
                                <div className="flex flex-wrap items-center gap-3 text-sm text-crict-muted">
                                    {selected.category && (
                                        <span className="rounded-full border border-crict-blue/20 bg-crict-blue-soft px-3 py-1 font-bold text-crict-blue">
                                            {selected.category}
                                        </span>
                                    )}
                                    {selected.published_at && (
                                        <span className="inline-flex items-center gap-1.5 font-medium">
                                            <Calendar className="h-4 w-4" />
                                            {new Date(selected.published_at).toLocaleDateString(
                                                'fr-FR'
                                            )}
                                        </span>
                                    )}
                                </div>
                                <h3 className="text-xl font-black text-crict-blue md:text-2xl">
                                    {selected.title}
                                </h3>
                                <p className="text-base font-medium leading-relaxed text-crict-black md:text-lg">
                                    {stripHtml(selected.content || selected.excerpt)}
                                </p>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
