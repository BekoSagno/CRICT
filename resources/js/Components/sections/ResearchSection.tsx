import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { Download } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import MotionCard from '@/Components/MotionCard';
import {
    documentTypes,
    downloadLabel,
    ProjectStatus,
    projectStatuses,
} from '@/config/catalog';
import { stripHtml } from '@/lib/html';
import { Project, Publication, RegulatoryText } from '@/types';

type ResearchTab = 'projects' | 'documents' | 'publications';
type DocumentSubFilter = 'decret' | 'arrete' | 'autre';

const OTHER_DOCUMENT_TYPES = [
    'note_service',
    'decision',
    'reglement_interieur',
    'code_ethique',
    'manuel_qualite',
    'charte_recherche',
] as const;

const projectSubLabels: Record<ProjectStatus, string> = {
    realise: 'Réalisés',
    en_cours: 'En cours',
    perspectives: 'Perspectives',
};

const documentSubLabels: Record<DocumentSubFilter, string> = {
    decret: 'Décrets',
    arrete: 'Arrêtés',
    autre: 'Autres',
};

const legacyAnchors = [
    'projects',
    'projects-realise',
    'projects-en_cours',
    'projects-perspectives',
    'documents',
    ...Object.keys(documentTypes).map((k) => `documents-${k}`),
    'publications',
    'recherches',
] as const;

function parseHash(hash: string): {
    tab: ResearchTab;
    projectFilter: ProjectStatus;
    documentFilter: DocumentSubFilter;
} {
    const id = hash.replace('#', '');

    if (id === 'publications') {
        return { tab: 'publications', projectFilter: 'realise', documentFilter: 'decret' };
    }

    if (id === 'documents' || id === 'documents-decret') {
        return { tab: 'documents', projectFilter: 'realise', documentFilter: 'decret' };
    }

    if (id === 'documents-arrete') {
        return { tab: 'documents', projectFilter: 'realise', documentFilter: 'arrete' };
    }

    if (id.startsWith('documents-')) {
        return { tab: 'documents', projectFilter: 'realise', documentFilter: 'autre' };
    }

    if (id === 'projects-en_cours') {
        return { tab: 'projects', projectFilter: 'en_cours', documentFilter: 'decret' };
    }

    if (id === 'projects-perspectives') {
        return { tab: 'projects', projectFilter: 'perspectives', documentFilter: 'decret' };
    }

    if (id === 'projects' || id === 'projects-realise' || id === 'recherches') {
        return { tab: 'projects', projectFilter: 'realise', documentFilter: 'decret' };
    }

    return { tab: 'projects', projectFilter: 'realise', documentFilter: 'decret' };
}

const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.05 },
};

interface Props {
    projects: Project[];
    regulatoryTexts: RegulatoryText[];
    publications: Publication[];
    title?: string | null;
    subtitle?: string | null;
}

function pillClass(active: boolean) {
    return `rounded-full px-5 py-2 text-sm font-bold transition ${
        active
            ? 'bg-crict-blue text-white shadow-soft'
            : 'border border-crict-border bg-white text-crict-black hover:border-crict-blue'
    }`;
}

function ProjectProgressOverlay({ value, active }: { value: number; active: boolean }) {
    const motionValue = useMotionValue(0);
    const rounded = useTransform(motionValue, (latest) => Math.round(latest));
    const [display, setDisplay] = useState(0);
    const radius = 34;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    useEffect(() => {
        const unsubscribe = rounded.on('change', (v) => setDisplay(v));
        return unsubscribe;
    }, [rounded]);

    useEffect(() => {
        if (!active) {
            motionValue.set(0);
            setDisplay(0);
            return;
        }
        const controls = animate(motionValue, value, { duration: 1.1, ease: 'easeOut' });
        return () => controls.stop();
    }, [active, value, motionValue]);

    return (
        <div
            className={`absolute inset-0 z-10 flex flex-col items-center justify-center rounded-[inherit] bg-crict-blue px-4 text-white transition duration-300 ${
                active ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
            }`}
        >
            <p className="mb-2 text-[11px] font-bold uppercase tracking-wider text-white/85">
                Taux d&apos;avancement
            </p>
            <p className="font-display text-4xl font-extrabold tabular-nums text-white">{display}%</p>
            <svg className="mt-3 h-20 w-20 -rotate-90" viewBox="0 0 80 80" aria-hidden>
                <circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.25)"
                    strokeWidth="6"
                />
                <motion.circle
                    cx="40"
                    cy="40"
                    r={radius}
                    fill="none"
                    stroke="white"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset: active ? offset : circumference }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                />
            </svg>
        </div>
    );
}

function ProjectCard({ item }: { item: Project }) {
    const [hovered, setHovered] = useState(false);
    const hasProgress = typeof item.progress === 'number';

    return (
        <article
            className="card-premium relative flex h-full min-h-[220px] flex-col overflow-hidden p-6"
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
            onFocus={() => setHovered(true)}
            onBlur={() => setHovered(false)}
            tabIndex={hasProgress ? 0 : undefined}
        >
            <p className="mb-3 text-xs font-bold uppercase tracking-wider text-crict-blue">
                {projectStatuses[item.status as ProjectStatus] ?? item.status}
            </p>
            <h4 className="mb-2 font-display text-lg font-extrabold text-crict-black">
                {item.title}
            </h4>
            <p className="body-copy flex-1">{stripHtml(item.description)}</p>
            {item.website_url && (
                <a
                    href={item.website_url}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-crict-blue transition hover:text-crict-blue-dark"
                    onClick={(e) => e.stopPropagation()}
                >
                    Accéder au projet
                </a>
            )}
            {hasProgress && <ProjectProgressOverlay value={item.progress!} active={hovered} />}
        </article>
    );
}

export default function ResearchSection({
    projects,
    regulatoryTexts,
    publications,
    title,
    subtitle,
}: Props) {
    const [activeTab, setActiveTab] = useState<ResearchTab>('projects');
    const [projectFilter, setProjectFilter] = useState<ProjectStatus>('realise');
    const [documentFilter, setDocumentFilter] = useState<DocumentSubFilter>('decret');

    const applyHash = (hash?: string) => {
        const parsed = parseHash(hash ?? window.location.hash);
        setActiveTab(parsed.tab);
        setProjectFilter(parsed.projectFilter);
        setDocumentFilter(parsed.documentFilter);
    };

    useEffect(() => {
        applyHash();

        const onHashChange = () => applyHash();
        const onCustomNav = (e: Event) => {
            const id = (e as CustomEvent<string>).detail;
            if (id) applyHash(`#${id}`);
        };

        window.addEventListener('hashchange', onHashChange);
        window.addEventListener('crict:hash-nav', onCustomNav);
        return () => {
            window.removeEventListener('hashchange', onHashChange);
            window.removeEventListener('crict:hash-nav', onCustomNav);
        };
    }, []);

    const visibleProjects = useMemo(
        () => projects.filter((p) => p.status === projectFilter),
        [projects, projectFilter],
    );

    const visibleDocuments = useMemo(() => {
        if (documentFilter === 'decret') {
            return regulatoryTexts.filter((t) => t.type === 'decret');
        }
        if (documentFilter === 'arrete') {
            return regulatoryTexts.filter((t) => t.type === 'arrete');
        }
        return regulatoryTexts.filter((t) =>
            (OTHER_DOCUMENT_TYPES as readonly string[]).includes(t.type),
        );
    }, [documentFilter, regulatoryTexts]);

    const mainTabs: { key: ResearchTab; label: string }[] = [
        { key: 'projects', label: 'Projets' },
        { key: 'documents', label: 'Textes & documents' },
        { key: 'publications', label: 'Publications' },
    ];

    return (
        <section id="recherches" className="section-alt section-pad scroll-mt-24">
            {/* Ancres compatibles avec le menu header existant */}
            <div className="relative -mt-24 h-0 overflow-hidden" aria-hidden="true">
                {legacyAnchors.map((id) => (
                    <span key={id} id={id} className="absolute top-0" />
                ))}
            </div>

            <div className="mx-auto max-w-7xl">
                <motion.div {...fadeUp} className="mb-10 text-center">
                    <h2 className="display-title">{title || 'Nos Recherches'}</h2>
                    <p className="body-copy mx-auto max-w-2xl">
                        {subtitle ||
                            'Projets, textes officiels et publications scientifiques du CRICT.'}
                    </p>
                </motion.div>

                <div className="mb-3 flex flex-wrap justify-center gap-2">
                    {mainTabs.map(({ key, label }) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => setActiveTab(key)}
                            className={pillClass(activeTab === key)}
                        >
                            {label}
                        </button>
                    ))}
                </div>

                {activeTab === 'projects' && (
                    <div className="mb-8 mt-5 flex flex-wrap justify-center gap-2">
                        {(Object.keys(projectStatuses) as ProjectStatus[]).map((status) => (
                            <button
                                key={status}
                                type="button"
                                onClick={() => setProjectFilter(status)}
                                className={pillClass(projectFilter === status)}
                            >
                                {projectSubLabels[status]}
                            </button>
                        ))}
                    </div>
                )}

                {activeTab === 'documents' && (
                    <div className="mb-8 mt-5 flex flex-wrap justify-center gap-2">
                        {(Object.keys(documentSubLabels) as DocumentSubFilter[]).map((key) => (
                            <button
                                key={key}
                                type="button"
                                onClick={() => setDocumentFilter(key)}
                                className={pillClass(documentFilter === key)}
                            >
                                {documentSubLabels[key]}
                            </button>
                        ))}
                    </div>
                )}

                {activeTab === 'projects' && (
                    <>
                        {visibleProjects.length === 0 ? (
                            <p className="text-center text-base font-medium text-crict-ink">
                                Aucun projet dans cette catégorie pour le moment.
                            </p>
                        ) : (
                            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {visibleProjects.map((item, i) => (
                                    <MotionCard key={item.id} delay={i * 0.08}>
                                        <ProjectCard item={item} />
                                    </MotionCard>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'documents' && (
                    <>
                        {visibleDocuments.length === 0 ? (
                            <p className="text-center text-base font-medium text-crict-ink">
                                Aucun document dans cette catégorie pour le moment.
                            </p>
                        ) : (
                            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {visibleDocuments.map((item, i) => (
                                    <MotionCard key={item.id} delay={i * 0.08}>
                                        <article className="card-premium flex h-full flex-col p-6">
                                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-crict-blue">
                                                {documentTypes[
                                                    item.type as keyof typeof documentTypes
                                                ] ?? item.type}
                                            </p>
                                            <h3 className="mb-3 font-display text-xl font-extrabold text-crict-black">
                                                {item.title}
                                            </h3>
                                            <p className="body-copy flex-1">
                                                {stripHtml(item.description)}
                                            </p>
                                            {item.file_url && (
                                                <a
                                                    href={item.file_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-crict-blue transition hover:text-crict-blue-dark"
                                                >
                                                    <Download className="h-4 w-4" />
                                                    {downloadLabel(item.file_url)}
                                                </a>
                                            )}
                                        </article>
                                    </MotionCard>
                                ))}
                            </div>
                        )}
                    </>
                )}

                {activeTab === 'publications' && (
                    <>
                        {publications.length === 0 ? (
                            <p className="text-center text-base font-medium text-crict-ink">
                                Aucune publication pour le moment.
                            </p>
                        ) : (
                            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                                {publications.map((item, i) => (
                                    <MotionCard key={item.id} delay={i * 0.08}>
                                        <article className="card-premium flex h-full flex-col p-6">
                                            <p className="mb-2 text-xs font-bold uppercase tracking-wider text-crict-blue">
                                                {item.type}
                                            </p>
                                            <h3 className="mb-3 font-display text-xl font-bold text-crict-black">
                                                {item.title}
                                            </h3>
                                            <p className="body-copy flex-1">
                                                {stripHtml(item.description)}
                                            </p>
                                            {item.file_url && (
                                                <a
                                                    href={item.file_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-crict-blue transition hover:text-crict-blue-dark"
                                                >
                                                    <Download className="h-4 w-4" />
                                                    {downloadLabel(item.file_url)}
                                                </a>
                                            )}
                                        </article>
                                    </MotionCard>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </div>
        </section>
    );
}
