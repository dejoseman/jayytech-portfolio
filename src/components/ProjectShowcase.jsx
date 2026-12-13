import React, { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, ChevronUp, CirclePlay, Github } from "lucide-react";
import Modal from "./Modal";
import SectionHeading from "./sections/SectionHeading";
import { projects, PROJECT_CATEGORIES } from "../data/projects";
import githubMeta from "../data/github-metadata.json";
import "./ProjectShowcase.css";

const GITHUB_USER = "dejoseman";
const HASH_PREFIX = "#project-";

const categoryLabel = (id) => PROJECT_CATEGORIES.find((c) => c.id === id)?.label ?? "Project";

/** Registry entry + build-time GitHub metadata (missing metadata simply hides those details). */
const withMeta = (p) => {
    const meta = p.repo ? githubMeta?.repos?.[p.repo] : null;
    const missing = p.repo && githubMeta?.missing?.includes(p.repo);
    return {
        ...p,
        repoUrl: missing ? null : meta?.url ?? (p.repo ? `https://github.com/${GITHUB_USER}/${p.repo}` : null),
        pushedAt: meta?.pushedAt ?? null,
        license: meta?.license ?? null,
    };
};

const formatMonth = (iso) => (iso ? new Date(iso).toLocaleDateString("en-GB", { month: "short", year: "numeric" }) : null);

const hostOf = (url) => {
    try {
        return new URL(url).host.replace(/^www\./, "");
    } catch {
        return "";
    }
};

const isLive = (status) => /live|production/i.test(status);

/* Real screenshot of the live deployment in a browser frame */
const Preview = ({ project, sizes, eager = false, caption = false }) => {
    if (!project.preview) {
        return (
            <div className="shot shot--empty" aria-hidden="true">
                <span>{project.title}</span>
            </div>
        );
    }
    const { src, small, page, captured } = project.preview;
    return (
        <figure className="shot">
            <div className="shot__bar" aria-hidden="true">
                <span className="shot__dots"><i /><i /><i /></span>
                <span className="shot__url">{hostOf(project.liveUrl)}</span>
            </div>
            <div className="shot__frame">
                <img
                    src={src}
                    srcSet={small ? `${small} 480w, ${src} 800w` : undefined}
                    sizes={sizes}
                    alt={`Screenshot of the ${project.title} ${page.toLowerCase()}`}
                    width="800"
                    height="450"
                    loading={eager ? "eager" : "lazy"}
                    decoding="async"
                />
            </div>
            {caption && (
                <figcaption className="shot__caption">
                    {page} of the live site, captured{" "}
                    {new Date(captured).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}.
                </figcaption>
            )}
        </figure>
    );
};

const Status = ({ status }) => (
    <span className={`status ${isLive(status) ? "status--live" : ""}`}>
        <span className="status__dot" aria-hidden="true" />
        {status}
    </span>
);

const ProjectLinks = ({ project, onOpen, compact = false }) => (
    <div className="plinks">
        <button type="button" className={`btn ${compact ? "btn-secondary btn-sm" : "btn-primary"}`} onClick={() => onOpen(project.slug)}>
            {compact ? "Details" : "Read the case study"} <ArrowRight size={16} aria-hidden="true" />
            <span className="sr-only"> — {project.title}</span>
        </button>
        {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={`btn btn-ghost ${compact ? "btn-sm" : ""}`}>
                Live site <ArrowUpRight size={16} aria-hidden="true" />
                <span className="sr-only"> of {project.title} (opens in a new tab)</span>
            </a>
        )}
        {project.repoUrl && (
            <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="icon-btn plinks__gh"
                aria-label={`${project.title} source code on GitHub (opens in a new tab)`}
                title="Source code on GitHub"
            >
                <Github size={18} aria-hidden="true" />
            </a>
        )}
    </div>
);

/* Featured: large editorial row, alternating sides */
const FeatureRow = ({ project, index, onOpen }) => (
    <article className={`feature ${index % 2 ? "feature--flip" : ""}`} aria-labelledby={`feature-${project.slug}`}>
        <div className="feature__media" data-reveal onClick={() => onOpen(project.slug)}>
            <Preview project={project} sizes="(max-width: 900px) 92vw, 680px" />
        </div>
        <div className="feature__body" data-reveal style={{ "--reveal-i": 1 }}>
            <p className="feature__meta">
                <span className="feature__index">{String(index + 1).padStart(2, "0")}</span>
                <span>{categoryLabel(project.category)}</span>
                <Status status={project.status} />
            </p>
            <h3 id={`feature-${project.slug}`} className="feature__title">
                {project.title}
                <span className="feature__subtitle">{project.subtitle}</span>
            </h3>
            <p className="feature__summary">{project.summary}</p>
            <ul className="feature__points" aria-label="Highlights">
                {project.features.slice(0, 3).map((f) => (
                    <li key={f}>{f}</li>
                ))}
            </ul>
            <p className="stackline">
                <span className="sr-only">Technologies: </span>
                {project.stack.slice(0, 6).join(" · ")}
            </p>
            <ProjectLinks project={project} onOpen={onOpen} />
        </div>
    </article>
);

/* Remaining projects: compact cards */
const ProjectCard = ({ project, onOpen }) => (
    <article className="pcard" data-reveal aria-labelledby={`card-${project.slug}`}>
        <div className="pcard__media" onClick={() => onOpen(project.slug)}>
            <Preview project={project} sizes="(max-width: 700px) 92vw, 560px" />
        </div>
        <div className="pcard__body">
            <p className="feature__meta">
                <span>{categoryLabel(project.category)}</span>
                <Status status={project.status} />
            </p>
            <h3 id={`card-${project.slug}`} className="pcard__title">
                {project.title}
                <span className="feature__subtitle">{project.subtitle}</span>
            </h3>
            <p className="pcard__summary">{project.summary}</p>
            <p className="stackline">
                <span className="sr-only">Technologies: </span>
                {project.stack.slice(0, 5).join(" · ")}
            </p>
            <ProjectLinks project={project} onOpen={onOpen} compact />
        </div>
    </article>
);

/* Architecture: the system's layers as found in the code, drawn top to bottom */
const Architecture = ({ layers }) => (
    <ol className="arch" aria-label="System layers, from the interface down">
        {layers.map((l, i) => (
            <li key={l.layer} className="arch__layer" style={{ "--i": i }}>
                <span className="arch__name">{l.layer}</span>
                <ul className="arch__items">
                    {l.items.map((it) => (
                        <li key={it}>{it}</li>
                    ))}
                </ul>
            </li>
        ))}
    </ol>
);

const Block = ({ title, children }) => (
    <section className="cs__block">
        <h3 className="cs__heading">{title}</h3>
        {children}
    </section>
);

const CaseStudy = ({ project, onClose }) => {
    const updated = formatMonth(project?.pushedAt);
    return (
        <Modal
            open={Boolean(project)}
            onClose={onClose}
            size="lg"
            title={project ? `${project.title} — ${project.subtitle}` : ""}
            subtitle={project ? `${categoryLabel(project.category)} · ${project.status}${updated ? ` · Updated ${updated}` : ""}` : ""}
            footer={
                project && (
                    <>
                        {project.liveUrl && (
                            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                                Open live site <ArrowUpRight size={16} aria-hidden="true" />
                            </a>
                        )}
                        {project.repoUrl && (
                            <a href={project.repoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                                <Github size={16} aria-hidden="true" /> Repository
                            </a>
                        )}
                        {project.demoVideoUrl && (
                            <a href={project.demoVideoUrl} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                                <CirclePlay size={16} aria-hidden="true" /> Demo video
                            </a>
                        )}
                    </>
                )
            }
        >
            {project && (
                <article className="cs">
                    <p className="cs__lead">{project.summary}</p>
                    <Preview project={project} sizes="(max-width: 900px) 92vw, 1000px" eager caption />

                    <div className="cs__split">
                        <Block title="The problem">
                            <p>{project.problem}</p>
                        </Block>
                        <Block title="The solution">
                            <p>{project.solution}</p>
                        </Block>
                    </div>

                    {project.architecture?.length > 0 && (
                        <Block title="Architecture">
                            <Architecture layers={project.architecture} />
                        </Block>
                    )}

                    <Block title="Implemented features">
                        <ul className="cs__list">
                            {project.features.map((f) => (
                                <li key={f}>{f}</li>
                            ))}
                        </ul>
                    </Block>

                    {project.highlights?.length > 0 && (
                        <Block title="Engineering & security notes">
                            <ul className="cs__list cs__list--muted">
                                {project.highlights.map((h) => (
                                    <li key={h}>{h}</li>
                                ))}
                            </ul>
                        </Block>
                    )}

                    <Block title="Technology">
                        <ul className="chips">
                            {project.stack.map((t) => (
                                <li key={t} className="chip">{t}</li>
                            ))}
                        </ul>
                    </Block>

                    <dl className="cs__facts">
                        <div><dt>My role</dt><dd>{project.role}</dd></div>
                        <div><dt>Status</dt><dd>{project.status}</dd></div>
                        {project.license && <div><dt>Licence</dt><dd>{project.license}</dd></div>}
                        {project.liveNote && <div><dt>Deployment</dt><dd>{project.liveNote}</dd></div>}
                    </dl>
                </article>
            )}
        </Modal>
    );
};

const ProjectShowcase = () => {
    const all = useMemo(() => projects.map(withMeta), []);
    const featured = all.filter((p) => p.featured);
    const more = all.filter((p) => !p.featured);
    const [expanded, setExpanded] = useState(false);
    const [openSlug, setOpenSlug] = useState(null);

    // Deep links: #project-<slug> opens that project's case study
    useEffect(() => {
        const fromHash = () => {
            const { hash } = window.location;
            if (hash.startsWith(HASH_PREFIX)) {
                const slug = decodeURIComponent(hash.slice(HASH_PREFIX.length));
                if (all.some((p) => p.slug === slug)) setOpenSlug(slug);
            }
        };
        fromHash();
        window.addEventListener("hashchange", fromHash);
        return () => window.removeEventListener("hashchange", fromHash);
    }, [all]);

    const open = useCallback((slug) => {
        setOpenSlug(slug);
        history.replaceState(null, "", `${HASH_PREFIX}${slug}`);
    }, []);

    const close = useCallback(() => {
        setOpenSlug(null);
        if (window.location.hash.startsWith(HASH_PREFIX)) {
            history.replaceState(null, "", window.location.pathname + window.location.search);
        }
    }, []);

    const toggle = () => {
        if (expanded) {
            setExpanded(false);
            document.getElementById("more-projects-anchor")?.scrollIntoView({ block: "center" });
        } else {
            setExpanded(true);
        }
    };

    const liveCount = all.filter((p) => p.liveUrl && p.slug !== "jayytech-portfolio").length;

    const jsonLd = useMemo(
        () =>
            JSON.stringify({
                "@context": "https://schema.org",
                "@type": "ItemList",
                name: "Software projects by Okechukwu Joseph",
                itemListElement: all.map((p, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    item: {
                        "@type": "SoftwareSourceCode",
                        name: `${p.title} — ${p.subtitle}`,
                        description: p.summary,
                        codeRepository: p.repoUrl ?? undefined,
                        programmingLanguage: p.stack.slice(0, 4),
                        author: { "@type": "Person", name: "Okechukwu Joseph" },
                        ...(p.liveUrl ? { url: p.liveUrl } : {}),
                    },
                })),
            }).replace(/</g, "\\u003c"),
        [all]
    );

    return (
        <section id="work" className="section work" aria-labelledby="work-title">
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd }} />
            <div className="container">
                <SectionHeading
                    id="work-title"
                    index="01"
                    label="Selected work"
                    title="Products I've designed, built and shipped."
                    lede={`${all.length} public projects from my GitHub, ${liveCount} of them live. Each is described from its source code, and the screenshots are of the live sites.`}
                />

                <div className="features">
                    {featured.map((p, i) => (
                        <FeatureRow key={p.slug} project={p} index={i} onOpen={open} />
                    ))}
                </div>

                {more.length > 0 && (
                    <div className="more" id="more-projects-anchor">
                        {expanded && (
                            <div id="more-projects" className="more__grid">
                                {more.map((p) => (
                                    <ProjectCard key={p.slug} project={p} onOpen={open} />
                                ))}
                            </div>
                        )}
                        <div className="more__actions">
                            <button
                                type="button"
                                className="btn btn-secondary btn-lg"
                                onClick={toggle}
                                aria-expanded={expanded}
                                aria-controls="more-projects"
                            >
                                {expanded ? (
                                    <>
                                        Show fewer projects <ChevronUp size={18} aria-hidden="true" />
                                    </>
                                ) : (
                                    <>
                                        View all projects <span className="count-pill">+{more.length}</span>
                                        <ChevronDown size={18} aria-hidden="true" />
                                    </>
                                )}
                            </button>
                            <a href={`https://github.com/${GITHUB_USER}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-lg">
                                <Github size={18} aria-hidden="true" /> All repositories on GitHub
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </div>
                    </div>
                )}
            </div>

            <CaseStudy project={all.find((p) => p.slug === openSlug) ?? null} onClose={close} />
        </section>
    );
};

export default ProjectShowcase;
