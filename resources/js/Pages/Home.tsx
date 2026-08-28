import { motion } from 'framer-motion';
import {
    ArrowRight,
    Brain,
    Building2,
    Cpu,
    Dna,
    FlaskConical,
    Shield,
    Sparkles,
    Target,
    User,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import MotionCard from '@/Components/MotionCard';
import NetworkCanvas from '@/Components/NetworkCanvas';
import ContactSection from '@/Components/sections/ContactSection';
import FooterSection from '@/Components/sections/FooterSection';
import NewsSection from '@/Components/sections/NewsSection';
import PartnersSection from '@/Components/sections/PartnersSection';
import ResearchSection from '@/Components/sections/ResearchSection';
import TeamOrgSection from '@/Components/sections/TeamOrgSection';
import TestimonialsSection from '@/Components/sections/TestimonialsSection';
import PublicLayout from '@/Layouts/PublicLayout';
import { stripHtml } from '@/lib/html';
import {
    Department,
    NewsItem,
    PageSection,
    Partner,
    Project,
    Publication,
    RegulatoryText,
    TeamMember,
    Testimonial,
} from '@/types';

interface OrgNodeData {
    id: string;
    title: string;
    subtitle?: string;
    highlight?: boolean;
    children?: OrgNodeData[];
}

type DomainEntry =
    | string
    | {
          name: string;
          description?: string;
          icon?: string;
      };

interface Props {
    sections: Record<string, PageSection>;
    departments: Department[];
    team: TeamMember[];
    projects: Project[];
    publications: Publication[];
    regulatoryTexts: RegulatoryText[];
    partners: Partner[];
    testimonials: Testimonial[];
    news: NewsItem[];
    orgChart: OrgNodeData[];
}

const fadeUp = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.05 },
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home({
    sections,
    departments,
    team,
    projects,
    publications,
    regulatoryTexts,
    partners,
    testimonials,
    news,
    orgChart,
}: Props) {
    const hero = sections.hero;
    const director = sections.director_word;
    const about = sections.about;
    const deptSection = sections.departments;
    const contentSection = sections.content_tabs;
    const footer = sections.footer;

    const domains = (about?.meta_data?.domains as DomainEntry[] | undefined) ?? [];

    const [openDepts, setOpenDepts] = useState<Set<number>>(new Set());
    const toggleDept = (id: number) =>
        setOpenDepts((prev) => {
            const next = new Set(prev);
            next.has(id) ? next.delete(id) : next.add(id);
            return next;
        });

    const domainMeta = useMemo(() => {
        const iconMap = {
            shield: Shield,
            brain: Brain,
            dna: Dna,
            cpu: Cpu,
        } as const;
        const defaultIcons = [Shield, Brain, Dna, Cpu];
        const defaultHints = [
            'Sécurité des SI, cryptographie et résilience numérique.',
            'Apprentissage automatique, vision et aide à la décision.',
            'Analyse de données biologiques et santé numérique.',
            'Objets connectés, télédétection et systèmes embarqués.',
        ];

        return domains.map((entry, i) => {
            if (typeof entry === 'string') {
                return {
                    name: entry,
                    Icon: defaultIcons[i % defaultIcons.length],
                    hint: defaultHints[i % defaultHints.length],
                };
            }

            const Icon =
                iconMap[entry.icon as keyof typeof iconMap] ??
                defaultIcons[i % defaultIcons.length];

            return {
                name: entry.name,
                Icon,
                hint: entry.description ?? defaultHints[i % defaultHints.length],
            };
        });
    }, [domains]);

    return (
        <PublicLayout>
            {/* HERO — thème sombre d’origine + nœuds agrandis */}
            <section
                id="hero"
                className="relative min-h-[560px] overflow-hidden bg-[#070B14] md:min-h-[620px]"
            >
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(30,95,200,0.18),transparent_55%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_42%,rgba(7,11,20,0.88)_0%,rgba(7,11,20,0.5)_42%,transparent_72%)]" />
                <NetworkCanvas theme="dark" />

                <div className="relative z-10 mx-auto flex min-h-[560px] max-w-5xl flex-col items-center justify-center px-6 pb-14 pt-28 text-center md:min-h-[620px] md:pb-16 md:pt-32">
                    <motion.div
                        initial={{ opacity: 0, y: 28 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, ease: 'easeOut' }}
                        className="w-full"
                    >
                        <motion.p
                            initial={{ opacity: 0, y: 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mb-4 font-display text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl"
                        >
                            CRICT
                        </motion.p>

                        <h1 className="mx-auto mb-3 max-w-3xl font-display text-lg font-semibold leading-snug text-white/95 sm:text-xl md:text-2xl md:leading-[1.25]">
                            {hero?.title ||
                                'Centre de Recherche en Informatique et Cyber-Technologie'}
                        </h1>

                        <p className="mx-auto max-w-2xl text-sm font-medium leading-relaxed text-slate-300 md:text-base">
                            {stripHtml(hero?.content)}
                        </p>

                        <div className="mt-14 flex flex-wrap items-center justify-center gap-3 md:mt-16">
                            <a
                                href="#about"
                                className="inline-flex items-center gap-2 rounded-full bg-crict-blue px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-crict-blue-dark"
                            >
                                {(hero?.meta_data?.cta_primary as string | undefined) ||
                                    (hero?.meta_data?.cta as string | undefined) ||
                                    'Découvrir le CRICT'}
                                <ArrowRight className="h-4 w-4" />
                            </a>
                            <a
                                href="#recherches"
                                className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3 text-sm font-bold text-white/90 backdrop-blur-sm transition hover:border-white/45 hover:bg-white/10 hover:text-white"
                            >
                                {(hero?.meta_data?.cta_secondary as string | undefined) ||
                                    'Explorer nos recherches'}
                                <ArrowRight className="h-4 w-4" />
                            </a>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mot du DG */}
            <section id="director" className="section-soft section-pad">
                <div className="mx-auto grid max-w-5xl items-center gap-8 lg:grid-cols-[minmax(240px,340px)_1fr] lg:gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55 }}
                        className="mx-auto w-full max-w-sm lg:mx-0 lg:max-w-none"
                    >
                        <div className="overflow-hidden rounded-2xl border border-crict-border shadow-card">
                            <div className="relative h-[340px] w-full sm:h-[380px]">
                                <img
                                    src={director?.media_url || '/logo_circt.png'}
                                    alt={director?.subtitle || 'Directeur Général du CRICT'}
                                    className="h-full w-full object-cover object-top"
                                />
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.55, delay: 0.08 }}
                    >
                        <h2 className="mb-5 font-display text-2xl font-extrabold tracking-tight text-crict-black md:text-3xl">
                            {director?.title || 'Mot du Directeur Général'}
                        </h2>
                        <blockquote className="border-l-[3px] border-crict-blue pl-5">
                            <p className="text-lg font-semibold italic leading-relaxed text-crict-ink md:text-xl">
                                « {stripHtml(director?.content)} »
                            </p>
                        </blockquote>
                        <div className="mt-5">
                            <p className="font-display text-lg font-extrabold text-crict-black">
                                {director?.subtitle || 'Dr Amara Camara'}
                            </p>
                            <p className="mt-0.5 text-sm font-semibold text-crict-blue">
                                {(director?.meta_data?.role as string) ||
                                    'Directeur Général du CRICT'}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* À propos — éditorial, peu de boîtes */}
            <section id="about" className="section-soft section-pad">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-10 max-w-4xl text-center">
                        <p className="eyebrow mb-4">{about?.subtitle}</p>
                        <h2 className="display-title mb-6">
                            {about?.title}
                        </h2>
                        <div className="mx-auto mb-8 h-1 w-24 rounded-full bg-crict-blue" />
                        <p className="body-copy mx-auto max-w-3xl">
                            {stripHtml(about?.content)}
                        </p>
                    </div>

                    <div className="mb-10 grid gap-5 md:grid-cols-2">
                        <MotionCard>
                            <div className="card-premium group h-full p-6">
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-crict-blue text-white shadow-soft">
                                    <Target className="h-5 w-5" />
                                </div>
                                <h3 className="mb-2 font-display text-xl font-extrabold text-crict-black">
                                    Mission
                                </h3>
                                <p className="body-copy">
                                    {(about?.meta_data?.mission as string) || ''}
                                </p>
                            </div>
                        </MotionCard>
                        <MotionCard delay={0.2}>
                            <div className="card-premium group h-full p-6">
                                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-crict-black text-white shadow-soft">
                                    <Sparkles className="h-5 w-5" />
                                </div>
                                <h3 className="mb-2 font-display text-xl font-extrabold text-crict-black">
                                    Vision
                                </h3>
                                <p className="body-copy">
                                    {(about?.meta_data?.vision as string) || ''}
                                </p>
                            </div>
                        </MotionCard>
                    </div>

                    <div id="expertise">
                        <div className="mb-10 text-center">
                            <p className="eyebrow mb-3">
                                {(about?.meta_data?.expertise_eyebrow as string) || 'Expertise'}
                            </p>
                            <h3 className="font-display text-2xl font-extrabold text-crict-black md:text-3xl">
                                {(about?.meta_data?.expertise_title as string) ||
                                    "Domaines d'expertise"}
                            </h3>
                            <p className="mx-auto mt-3 max-w-2xl body-copy">
                                {(about?.meta_data?.expertise_subtitle as string) ||
                                    "Quatre piliers scientifiques qui structurent la recherche et l'innovation du CRICT."}
                            </p>
                        </div>
                        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                            {domainMeta.map(({ name, Icon, hint }, i) => (
                                <motion.article
                                    key={name}
                                    initial={{ opacity: 0, y: 72, scale: 0.86 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: false, amount: 0.35 }}
                                    transition={{ delay: i * 0.12, duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                                    whileHover={{
                                        y: -12,
                                        scale: 1.05,
                                        transition: { type: 'spring', stiffness: 360, damping: 16 },
                                    }}
                                    whileTap={{ scale: 0.98 }}
                                    className="card-premium group h-full p-7"
                                >
                                    <div className="mb-6 flex items-start justify-between gap-3">
                                        <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-crict-blue text-white shadow-soft transition duration-300 group-hover:scale-110">
                                            <Icon className="h-6 w-6" strokeWidth={2} />
                                        </span>
                                        <span className="font-display text-3xl font-extrabold tabular-nums text-crict-blue/20 transition group-hover:text-crict-blue/35">
                                            0{i + 1}
                                        </span>
                                    </div>
                                    <h4 className="mb-2 font-display text-lg font-extrabold leading-snug text-crict-black">
                                        {name}
                                    </h4>
                                    <p className="text-base font-medium leading-relaxed text-crict-ink">
                                        {hint}
                                    </p>
                                </motion.article>
                            ))}
                        </div>
                    </div>

                    {/* Départements — intégrés dans la présentation */}
                    <div id="departments" className="mt-14 scroll-mt-24">
                        <div className="mb-8 text-center">
                            <p className="eyebrow mb-3">{deptSection?.subtitle || 'Organisation'}</p>
                            <h3 className="font-display text-2xl font-extrabold text-crict-black md:text-3xl">
                                {deptSection?.title || 'Nos Départements'}
                            </h3>
                            <p className="mx-auto mt-3 max-w-2xl body-copy">
                                {stripHtml(deptSection?.content)}
                            </p>
                        </div>

                        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                            {departments.map((dept, index) => {
                                const isOpen = openDepts.has(dept.id);
                                return (
                                    <MotionCard key={dept.id} delay={index * 0.12}>
                                        <article
                                            id={`department-${dept.id}`}
                                            className="card-premium group flex h-full scroll-mt-24 flex-col p-6"
                                        >
                                            <div className="mb-3 flex items-center gap-3">
                                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-crict-blue text-white shadow-soft">
                                                    <Building2 className="h-5 w-5" />
                                                </span>
                                                <span className="text-sm font-semibold text-crict-blue">
                                                    0{index + 1}
                                                </span>
                                            </div>
                                            <h4 className="mb-2 font-display text-lg font-extrabold leading-snug text-crict-black">
                                                {dept.name}
                                            </h4>
                                            <p className="mb-4 flex-1 text-sm font-medium leading-relaxed text-crict-ink">
                                                {stripHtml(dept.description) || ''}
                                            </p>
                                            <button
                                                type="button"
                                                onClick={() => toggleDept(dept.id)}
                                                className="inline-flex items-center gap-1.5 text-sm font-bold text-crict-blue transition hover:text-crict-blue-dark"
                                            >
                                                {isOpen ? 'Masquer les détails' : 'Voir les détails'}
                                                <ArrowRight className={`h-4 w-4 transition-transform ${isOpen ? 'rotate-90' : ''}`} />
                                            </button>
                                            {isOpen && dept.laboratories && dept.laboratories.length > 0 && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    className="mt-4 space-y-2 border-t border-crict-border pt-4"
                                                >
                                                    {dept.laboratories.map((lab) => (
                                                        <div key={lab.id}>
                                                            <p className="text-base font-bold text-crict-blue">
                                                                <FlaskConical className="mr-1 inline h-4 w-4" />
                                                                {lab.name}
                                                            </p>
                                                            {lab.head_person && (
                                                                <p className="mt-0.5 flex items-center gap-1.5 text-sm font-semibold text-crict-ink">
                                                                    <User className="h-3.5 w-3.5 shrink-0" />
                                                                    {lab.head_person}
                                                                </p>
                                                            )}
                                                        </div>
                                                    ))}
                                                </motion.div>
                                            )}
                                        </article>
                                    </MotionCard>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <TeamOrgSection section={sections.team} team={team} orgTree={orgChart} />

            <ResearchSection
                projects={projects}
                regulatoryTexts={regulatoryTexts}
                publications={publications}
                title={contentSection?.title}
                subtitle={contentSection?.subtitle}
            />

            <PartnersSection section={sections.partners} partners={partners} />

            <NewsSection section={sections.news} news={news} />

            <TestimonialsSection
                section={sections.testimonials}
                testimonials={testimonials}
            />

            <ContactSection
                section={sections.contact}
                rdvUrl={
                    (sections.contact?.meta_data?.rdv_url as string | undefined) ||
                    (sections.header?.meta_data?.rdv_url as string | undefined)
                }
            />

            <FooterSection
                section={footer}
                rdvUrl={
                    (sections.contact?.meta_data?.rdv_url as string | undefined) ||
                    (sections.header?.meta_data?.rdv_url as string | undefined)
                }
            />
        </PublicLayout>
    );
}
