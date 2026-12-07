import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Github, CheckCircle, Cpu, ExternalLink } from "lucide-react";
import { selectedProjects, secondaryProjects } from "@/data/portfolio";
import { SiteLayout } from "@/components/site-layout";

type CaseStudyParams = Promise<{ slug: string }>;

const SLUG_ALIASES: Record<string, string> = {
    "pharmacy-inventory": "medisync-core",
    "smart-bus": "track-my-bus",
    "study-assistant": "ai-study-assistant",
    "ocean-view": "ocean-view-resort"
};

function resolveSlug(slug: string): string {
    return SLUG_ALIASES[slug] || slug;
}

export async function generateStaticParams() {
    const all = [...selectedProjects, ...secondaryProjects];
    const canonical = all.map((p) => ({ slug: p.slug }));
    const aliases = Object.keys(SLUG_ALIASES).map((slug) => ({ slug }));
    return [...canonical, ...aliases];
}

/** Trim a string to at most `max` characters at a word boundary. */
function trimDescription(text: string, max = 155): string {
    if (text.length <= max) return text;
    const cut = text.lastIndexOf(" ", max);
    return text.slice(0, cut > 0 ? cut : max) + "\u2026";
}

/** Convert ALL-CAPS project title to Title Case for use in keywords. */
function toTitleCase(str: string): string {
    return str.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
}

export async function generateMetadata({ params }: { params: CaseStudyParams }): Promise<Metadata> {
    const { slug } = await params;
    const allProjects = [...selectedProjects, ...secondaryProjects];
    const targetSlug = resolveSlug(slug);
    const project = allProjects.find((p) => p.slug === targetSlug);

    if (!project) {
        return { title: "Project Not Found", robots: { index: false } };
    }

    const siteUrl = "https://ishan-chinthaka.vercel.app";
    const rawDescription = project.overview || project.description;
    const description = trimDescription(rawDescription);
    const titleCased = toTitleCase(project.title);

    return {
        title: `${titleCased} — Case Study`,
        description,
        keywords: [
            titleCased,
            `${titleCased} case study`,
            `${titleCased} architecture`,
            ...project.stack,
            "Ishan Chinthaka",
            "Software Engineer Sri Lanka",
            "Full Stack Developer Sri Lanka"
        ],
        alternates: {
            canonical: `/projects/${project.slug}`
        },
        openGraph: {
            title: `${titleCased} | ${project.subtitle}`,
            description,
            url: `${siteUrl}/projects/${project.slug}`,
            type: "article",
            images: [
                {
                    url: project.image,
                    width: 1200,
                    height: 630,
                    alt: `${titleCased} — ${project.subtitle}`
                }
            ]
        },
        twitter: {
            card: "summary_large_image",
            title: `${titleCased} | ${project.subtitle}`,
            description,
            images: [project.image],
            creator: "@ish_22"
        }
    };
}

export default async function CaseStudyPage({ params }: { params: CaseStudyParams }) {
    const { slug } = await params;
    const allProjects = [...selectedProjects, ...secondaryProjects];
    const targetSlug = resolveSlug(slug);
    const project = allProjects.find((p) => p.slug === targetSlug);

    if (!project) {
        notFound();
    }

    const siteUrl = "https://ishan-chinthaka.vercel.app";

    const projectStructuredData = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.overview || project.description,
        applicationCategory: "WebApplication",
        operatingSystem: "Web Browser",
        author: {
            "@type": "Person",
            name: "Ishan Chinthaka",
            url: siteUrl
        },
        offers: {
            "@type": "Offer",
            price: "0",
            priceCurrency: "USD"
        },
        url: `${siteUrl}/projects/${project.slug}`,
        image: `${siteUrl}${project.image}`
    };

    return (
        <SiteLayout>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                    __html: JSON.stringify(projectStructuredData)
                }}
            />
            <article className="min-h-screen pt-28 pb-24 bg-[--bg] text-[--text]">
                <div className="container-lg max-w-5xl">
                    {/* Back Navigation Button */}
                    <Link
                        href="/projects"
                        className="inline-flex items-center gap-2 font-mono text-xs font-bold text-[--muted] hover:text-[--lime] transition-colors mb-8"
                    >
                        <ArrowLeft size={16} />
                        <span>BACK TO WORK</span>
                    </Link>

                    {/* Header Metadata */}
                    <div className="border-b border-[--border] pb-8">
                        <div className="flex flex-wrap items-center gap-4 font-mono text-xs text-[--muted] mb-4">
                            <span className="text-[--lime] font-bold">{project.number}</span>
                            <span className="opacity-50">/</span>
                            <span>{project.year}</span>
                            <span className="opacity-50">/</span>
                            <span className="text-[--lime] border border-[--lime]/30 bg-[--lime]/10 px-2.5 py-1 font-bold">
                                {project.projectType || project.status}
                            </span>
                        </div>

                        <h1 className="display-lg text-[--text] mt-2 mb-4">
                            {project.title}
                        </h1>
                        <p className="text-xl font-mono text-[--lime]">{project.subtitle}</p>

                        {/* My Individual Contribution Banner */}
                        {project.myContribution && (
                            <div className="mt-6 p-4 sm:p-5 rounded-xl border border-[--lime]/30 bg-[--lime]/5">
                                <span className="font-mono text-xs font-bold uppercase tracking-widest text-[--lime] block mb-1">
                                    My Role & Contribution
                                </span>
                                <p className="text-sm text-[--text] leading-relaxed">
                                    {project.myContribution}
                                </p>
                            </div>
                        )}

                        {/* Business Impact Banner */}
                        {project.businessImpact && (
                            <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4">
                                <span className="h-2 w-2 rounded-full bg-emerald-500 mt-1.5 shrink-0 animate-pulse" />
                                <div>
                                    <span className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-700 dark:text-emerald-400 block mb-1">
                                        Business Value
                                    </span>
                                    <p className="text-sm text-[--text] leading-relaxed">
                                        {project.businessImpact}
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-6 font-mono text-xs border-t border-[--border] pt-6">
                            <div>
                                <p className="text-[--muted] text-[10px] mb-1">ROLE</p>
                                <p className="text-[--text] font-semibold">{project.role}</p>
                            </div>
                            <div>
                                <p className="text-[--muted] text-[10px] mb-1">CATEGORY</p>
                                <p className="text-[--text] font-semibold">{project.category}</p>
                            </div>
                            <div>
                                <p className="text-[--muted] text-[10px] mb-1">YEAR</p>
                                <p className="text-[--text] font-semibold">{project.year}</p>
                            </div>
                            <div>
                                <p className="text-[--muted] text-[10px] mb-1">TECH STACK</p>
                                <p className="text-[--lime] font-semibold">{project.stack.slice(0, 4).join(" · ")}</p>
                            </div>
                        </div>
                    </div>

                    {/* Hero Visual Image */}
                    <div className="relative mt-12 aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[--border] bg-[--surface] shadow-xl">
                        <Image
                            src={project.image}
                            alt={`${project.title} - ${project.subtitle} user interface screenshot`}
                            fill
                            priority
                            sizes="(max-width: 1024px) 100vw, 1024px"
                            className="object-cover"
                        />
                        <div className="absolute bottom-3 right-3 bg-black/80 backdrop-blur-md border border-white/10 px-3 py-1 rounded font-mono text-[10px] text-[--lime]">
                            APPLICATION SCREENSHOT
                        </div>
                    </div>

                    {/* Chapter-by-Chapter Technical Case Study Presentation */}
                    <div className="mt-12 sm:mt-16 space-y-10 sm:space-y-16">
                        {/* 01 — Overview */}
                        <section className="p-5 sm:p-8 border border-[--border] bg-[--surface]/20">
                            <span className="label-lime block mb-4">01 — OVERVIEW</span>
                            <h2 className="text-xl sm:text-2xl font-bold text-[--text] mb-4">Project Overview</h2>
                            <p className="text-sm sm:text-base text-[--muted] leading-relaxed">
                                {project.overview}
                            </p>
                        </section>

                        {/* 02 — Problem & Users */}
                        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2">
                            <section className="p-5 sm:p-8 border border-[--border] bg-[--surface]/20">
                                <span className="label-muted block mb-4">02 — THE PROBLEM</span>
                                <h3 className="text-lg sm:text-xl font-bold text-[--text] mb-3">The Problem</h3>
                                <p className="text-sm text-[--muted] leading-relaxed">
                                    {project.problem}
                                </p>
                            </section>

                            <section className="p-5 sm:p-8 border border-[--border] bg-[--surface]/20">
                                <span className="label-muted block mb-4">03 — TARGET USERS</span>
                                <h3 className="text-lg sm:text-xl font-bold text-[--text] mb-3">Who It&apos;s For</h3>
                                <p className="text-sm text-[--muted] leading-relaxed">
                                    {project.users}
                                </p>
                            </section>
                        </div>

                        {/* 04 — Product Goals */}
                        <section className="p-5 sm:p-8 border border-[--border] bg-[--surface]/20">
                            <span className="label-lime block mb-4">04 — PRODUCT GOALS</span>
                            <h2 className="text-xl sm:text-2xl font-bold text-[--text] mb-4">Project Goals</h2>
                            <ul className="space-y-3 font-mono text-xs sm:text-sm text-[--muted]">
                                {project.goals.map((goal, idx) => (
                                    <li key={idx} className="flex items-start gap-3 sm:gap-4">
                                        <CheckCircle size={18} className="text-[--lime] shrink-0 mt-0.5" />
                                        <span>{goal}</span>
                                    </li>
                                ))}
                            </ul>
                        </section>

                        {/* 05 — Research & User Flow */}
                        <div className="grid gap-6 sm:gap-8 sm:grid-cols-2">
                            <section className="p-5 sm:p-8 border border-[--border] bg-[--surface]/20">
                                <span className="label-muted block mb-4">05 — RESEARCH & INSIGHTS</span>
                                <p className="text-sm text-[--muted] leading-relaxed">
                                    {project.research}
                                </p>
                            </section>

                            <section className="p-5 sm:p-8 border border-[--border] bg-[--surface]/20">
                                <span className="label-muted block mb-4">06 — USER FLOW</span>
                                <p className="font-mono text-xs text-[--lime] leading-relaxed break-words">
                                    {project.userFlow}
                                </p>
                            </section>
                        </div>

                        {/* 07 — Technical Architecture & Challenges */}
                        <section className="p-5 sm:p-8 border border-[--lime]/30 bg-[--lime]/5">
                            <div className="flex items-center gap-2 font-mono text-xs text-[--lime] mb-4">
                                <Cpu size={16} />
                                <span>07 — BACKEND ARCHITECTURE & ENGINE</span>
                            </div>
                            <h2 className="text-xl sm:text-2xl font-bold text-[--text] mb-4">Architecture & Challenges</h2>
                            <p className="text-sm text-[--muted] leading-relaxed mb-6">
                                {project.architectureNotes}
                            </p>

                            <div className="border-t border-[--border] pt-6">
                                <h4 className="font-mono text-xs text-[--lime] uppercase mb-4">Challenge & Solution</h4>
                                <p className="text-sm text-[--muted] mb-3">
                                    <strong className="text-[--text]">Challenge:</strong> {project.challenges}
                                </p>
                                <p className="text-sm text-[--muted]">
                                    <strong className="text-[--lime]">Solution:</strong> {project.solution}
                                </p>
                            </div>
                        </section>

                        {/* 08 — Result & Impact */}
                        <section className="p-5 sm:p-8 border border-[--lime]/30 bg-[--lime]/10">
                            <span className="label-lime block mb-4">08 — RESULT & OUTCOME</span>
                            <h2 className="text-xl sm:text-2xl font-bold text-[--text] mb-4">Result & Outcome</h2>
                            <p className="text-sm sm:text-base font-semibold text-[--lime] leading-relaxed">
                                {project.result}
                            </p>
                        </section>
                    </div>

                    {/* Footer CTAs */}
                    <div className="mt-12 sm:mt-16 border-t border-[--border] pt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                        <Link
                            href="/projects"
                            className="inline-flex items-center justify-center gap-2 font-mono text-xs font-bold text-[--muted] hover:text-[--lime] transition-colors py-2.5"
                        >
                            <ArrowLeft size={16} />
                            <span>EXPLORE ALL PROJECTS</span>
                        </Link>

                        {project.link && project.link !== "#" && (
                            <Link
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 border border-[--lime] bg-[--lime] text-[--btn-text] px-5 py-2.5 font-mono text-xs font-bold hover:bg-transparent hover:text-[--lime] transition-all min-h-[44px]"
                            >
                                <span>LIVE APPLICATION</span>
                                <ExternalLink size={14} />
                            </Link>
                        )}
                        {project.repo && typeof project.repo === "string" && (
                            <Link
                                href={project.repo}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center gap-2 border border-[--border] px-4 py-2.5 font-mono text-xs text-[--text] hover:border-[--lime] hover:text-[--lime] transition-all min-h-[44px]"
                            >
                                <Github size={16} />
                                <span>VIEW SOURCE REPOSITORY</span>
                            </Link>
                        )}
                        {project.repo && typeof project.repo === "object" && (
                            <div className="flex flex-wrap items-center gap-2">
                                {project.repo.frontend && (
                                    <Link
                                        href={project.repo.frontend}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 border border-[--border] px-4 py-2.5 font-mono text-xs text-[--text] hover:border-[--lime] hover:text-[--lime] transition-all min-h-[44px]"
                                    >
                                        <Github size={16} />
                                        <span>FRONTEND REPO</span>
                                    </Link>
                                )}
                                {project.repo.backend && (
                                    <Link
                                        href={project.repo.backend}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center justify-center gap-2 border border-[--border] px-4 py-2.5 font-mono text-xs text-[--text] hover:border-[--lime] hover:text-[--lime] transition-all min-h-[44px]"
                                    >
                                        <Github size={16} />
                                        <span>BACKEND REPO</span>
                                    </Link>
                                )}
                            </div>
                        )}
                    </div>
                </div>
            </article>
        </SiteLayout>
    );
}
