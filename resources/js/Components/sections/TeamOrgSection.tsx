import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Network, Users, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { stripHtml } from '@/lib/html';
import { PageSection, TeamMember } from '@/types';

interface Props {
    section?: PageSection;
    team: TeamMember[];
    orgTree?: OrgNodeData[];
}

type Tab = 'equipe' | 'organigramme';

interface OrgNodeData {
    id: string;
    title: string;
    subtitle?: string;
    highlight?: boolean;
    children?: OrgNodeData[];
}

function OrgNode({ node }: { node: OrgNodeData }) {
    const hasChildren = Boolean(node.children?.length);

    return (
        <div className="flex w-full flex-col items-stretch xl:w-auto xl:items-center">
            <motion.div
                whileHover={{
                    y: -6,
                    scale: 1.03,
                    transition: { type: 'spring', stiffness: 400, damping: 16 },
                }}
                className={`relative z-10 mx-auto w-full max-w-md rounded-2xl border px-5 py-4 text-center shadow-card hover-glow xl:min-w-[240px] xl:max-w-[280px] ${
                    node.highlight
                        ? 'border-crict-blue/40 bg-crict-blue text-white shadow-soft'
                        : 'border-crict-border bg-white text-crict-black'
                }`}
            >
                <p
                    className={`text-lg font-black leading-snug md:text-xl ${
                        node.highlight ? 'text-white' : 'text-crict-blue'
                    }`}
                >
                    {node.title}
                </p>
                {node.subtitle && (
                    <p
                        className={`mt-1.5 text-base font-semibold leading-snug ${
                            node.highlight ? 'text-white/90' : 'text-crict-ink'
                        }`}
                    >
                        {node.subtitle}
                    </p>
                )}
            </motion.div>

            {hasChildren && (
                <>
                    <div className="mx-auto h-6 w-px bg-crict-blue/35" />
                    <div className="relative flex w-full flex-col items-stretch gap-4 pl-4 xl:w-auto xl:flex-row xl:items-start xl:justify-center xl:gap-6 xl:pl-0">
                        {node.children!.length > 1 && (
                            <div className="absolute left-[10%] right-[10%] top-0 hidden h-px bg-crict-blue/35 xl:block" />
                        )}
                        {node.children!.map((child) => (
                            <div
                                key={child.id}
                                className="relative flex w-full flex-col items-stretch border-l-2 border-crict-blue/25 pl-4 xl:w-auto xl:items-center xl:border-l-0 xl:pl-0"
                            >
                                <div className="mx-auto mb-0 hidden h-6 w-px bg-crict-blue/35 xl:block" />
                                <OrgNode node={child} />
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export default function TeamOrgSection({ section, team, orgTree = [] }: Props) {
    const [tab, setTab] = useState<Tab>('equipe');
    const [selected, setSelected] = useState<TeamMember | null>(null);
    const [paused, setPaused] = useState(false);
    const trackRef = useRef<HTMLDivElement>(null);
    const offsetRef = useRef(0);

    useEffect(() => {
        const syncHash = (incomingId?: string) => {
            const current = incomingId ?? window.location.hash.replace('#', '');
            if (current === 'organigramme') {
                setTab('organigramme');
            } else if (current === 'team') {
                setTab('equipe');
            }
        };
        syncHash();
        const onHashNav = (event: Event) => {
            const custom = event as CustomEvent<string>;
            syncHash(custom.detail);
        };
        window.addEventListener('hashchange', syncHash);
        window.addEventListener('crict:hash-nav', onHashNav as EventListener);
        return () => {
            window.removeEventListener('hashchange', syncHash);
            window.removeEventListener('crict:hash-nav', onHashNav as EventListener);
        };
    }, []);

    const copies = team.length > 0 && team.length < 4 ? 3 : 2;

    const loopItems = useMemo(() => {
        if (team.length === 0) return [];
        return Array.from({ length: copies }, () => team).flat();
    }, [team, copies]);

    useEffect(() => {
        if (tab !== 'equipe') return;
        const track = trackRef.current;
        if (!track || team.length === 0) return;

        let frame = 0;
        const speed = 0.55;

        const tick = () => {
            if (!paused && track) {
                offsetRef.current -= speed;
                const segment = track.scrollWidth / copies;
                if (Math.abs(offsetRef.current) >= segment) {
                    offsetRef.current = 0;
                }
                track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
            }
            frame = requestAnimationFrame(tick);
        };

        frame = requestAnimationFrame(tick);
        return () => cancelAnimationFrame(frame);
    }, [tab, team.length, paused, copies]);

    const nudge = (direction: 'left' | 'right') => {
        const track = trackRef.current;
        if (!track) return;
        const step = 280;
        offsetRef.current += direction === 'left' ? step : -step;
        const segment = track.scrollWidth / copies;
        if (Math.abs(offsetRef.current) >= segment) offsetRef.current = 0;
        if (offsetRef.current > 0) offsetRef.current = -segment + offsetRef.current;
        track.style.transform = `translate3d(${offsetRef.current}px, 0, 0)`;
    };

    return (
        <section id="team" className="section-soft scroll-mt-24 py-12 md:py-16">
            <div className="mx-auto max-w-7xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-8 flex flex-col items-center text-center"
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

                    <div className="mt-8 flex flex-wrap justify-center gap-3">
                        {(
                            [
                                { id: 'equipe' as const, label: 'Équipe', icon: Users },
                                { id: 'organigramme' as const, label: 'Organigramme', icon: Network },
                            ] as const
                        ).map(({ id, label, icon: Icon }) => (
                            <motion.button
                                key={id}
                                type="button"
                                whileHover={{ scale: 1.04 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setTab(id)}
                                className={`chip-label inline-flex items-center gap-2.5 rounded-lg px-7 py-3.5 transition-all ${
                                    tab === id
                                        ? 'border border-crict-blue/30 bg-crict-blue text-white shadow-soft'
                                        : 'border border-crict-border bg-white text-crict-black hover:border-crict-blue/40 hover:text-crict-blue'
                                }`}
                            >
                                <Icon className="h-6 w-6" />
                                {label}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </div>

            <AnimatePresence mode="wait">
                {tab === 'equipe' ? (
                    <motion.div
                        key="equipe"
                        initial={{ opacity: 0, x: 48 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -48 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <div className="mx-auto mb-4 flex max-w-7xl justify-end gap-2 px-6">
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

                        <div
                            className="relative overflow-hidden"
                            onMouseEnter={() => setPaused(true)}
                            onMouseLeave={() => setPaused(false)}
                            onTouchStart={() => setPaused(true)}
                            onTouchEnd={() => setPaused(false)}
                        >
                            <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent md:w-16" />
                            <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent md:w-16" />

                            <div
                                ref={trackRef}
                                className="flex w-max gap-5 will-change-transform px-6"
                                style={{ transform: 'translate3d(0,0,0)' }}
                            >
                                {loopItems.map((member, index) => {
                                    const name =
                                        member.full_name ||
                                        `${member.first_name} ${member.last_name}`;
                                    return (
                                        <article
                                            key={`${member.id}-${index}`}
                                            className="card-accent hover-lift hover-glow group flex w-[240px] shrink-0 flex-col items-center rounded-2xl border border-crict-border bg-white px-5 py-7 text-center shadow-card transition hover:border-crict-blue sm:w-[260px]"
                                        >
                                            <div className="mb-4 overflow-hidden rounded-full border-2 border-crict-blue/25 shadow-soft transition duration-500 group-hover:scale-110 group-hover:border-crict-blue">
                                                {member.photo_url ? (
                                                    <img
                                                        src={member.photo_url}
                                                        alt={name}
                                                        className="h-28 w-28 object-cover"
                                                    />
                                                ) : (
                                                    <div className="flex h-28 w-28 items-center justify-center bg-crict-blue-soft text-2xl font-black text-crict-blue">
                                                        {member.first_name[0]}
                                                        {member.last_name[0]}
                                                    </div>
                                                )}
                                            </div>

                                            <h3 className="text-lg font-bold leading-snug text-crict-black transition group-hover:text-crict-blue">
                                                {name}
                                            </h3>
                                            <p className="mt-1 text-sm font-bold text-crict-blue">
                                                {member.role}
                                            </p>
                                            <p className="mt-3 line-clamp-2 min-h-[2.75rem] text-sm font-semibold leading-relaxed text-crict-ink">
                                                {stripHtml(member.bio) || 'Membre du personnel du CRICT.'}
                                            </p>

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setPaused(true);
                                                    setSelected(member);
                                                }}
                                                className="hover-btn mt-5 inline-flex items-center gap-2 rounded-lg bg-crict-blue px-4 py-2 text-sm font-bold text-white hover:bg-crict-blue-dark"
                                            >
                                                En savoir plus <ArrowRight className="h-4 w-4" />
                                            </button>
                                        </article>
                                    );
                                })}
                            </div>
                        </div>
                    </motion.div>
                ) : (
                    <motion.div
                        key="organigramme"
                        id="organigramme"
                        initial={{ opacity: 0, x: 48 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -48 }}
                        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                        className="mx-auto max-w-7xl scroll-mt-24 px-4"
                    >
                        <p className="mb-8 text-center text-sm font-medium text-crict-ink md:text-base">
                            Structure hiérarchique du CRICT (parent → enfants).
                        </p>

                        {orgTree.length === 0 ? (
                            <p className="text-center text-crict-muted">
                                L&apos;organigramme n&apos;est pas encore configuré.
                            </p>
                        ) : (
                            <div className="px-2 py-4 xl:overflow-x-auto xl:pb-6">
                                <div className="mx-auto flex w-full max-w-lg flex-col items-center gap-8 xl:max-w-none xl:flex-row xl:justify-center">
                                    {orgTree.map((node) => (
                                        <OrgNode key={node.id} node={node} />
                                    ))}
                                </div>
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <AnimatePresence>
                {selected && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[60] flex items-center justify-center bg-crict-black/45 p-4 backdrop-blur-md"
                        onClick={() => {
                            setSelected(null);
                            setPaused(false);
                        }}
                    >
                        <motion.div
                            initial={{ opacity: 0, scale: 0.92 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="relative w-full max-w-lg rounded-2xl border border-crict-border bg-white p-8 text-center shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                type="button"
                                onClick={() => {
                                    setSelected(null);
                                    setPaused(false);
                                }}
                                className="absolute right-4 top-4 text-crict-muted hover:text-crict-blue"
                            >
                                <X className="h-5 w-5" />
                            </button>
                            <div className="mx-auto mb-5 overflow-hidden rounded-full border-2 border-crict-blue/30">
                                {selected.photo_url ? (
                                    <img
                                        src={selected.photo_url}
                                        alt=""
                                        className="mx-auto h-32 w-32 object-cover"
                                    />
                                ) : (
                                    <div className="mx-auto flex h-32 w-32 items-center justify-center bg-crict-blue-soft text-3xl font-black text-crict-blue">
                                        {selected.first_name[0]}
                                        {selected.last_name[0]}
                                    </div>
                                )}
                            </div>
                            <h3 className="text-2xl font-black text-crict-blue">
                                {selected.full_name ||
                                    `${selected.first_name} ${selected.last_name}`}
                            </h3>
                            <p className="mt-2 text-base font-bold text-crict-black">{selected.role}</p>
                            <p className="mt-4 text-base font-semibold leading-relaxed text-crict-ink">
                                {stripHtml(selected.bio) || 'Profil membre du personnel CRICT.'}
                            </p>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
