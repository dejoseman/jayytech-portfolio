import React, { useMemo, useState } from "react";
import {
    Award,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    Eye,
    FileText,
    ShieldCheck,
    ZoomIn,
    ZoomOut,
} from "lucide-react";
import Modal from "./Modal";
import SectionHeading from "./sections/SectionHeading";
import { publishedCertifications, CREDENTIAL_KINDS, CREDENTIAL_GROUPS } from "../data/certifications";
import { useMediaQuery } from "../hooks/useMediaQuery";
import "./Certifications.css";

const FEATURED_LIMIT = 6;
const SUBJECTS_PREVIEW = 12;
const SUBJECTS_PREVIEW_PHONE = 6;

/** Collapse grouped credentials (e.g. one programme's set of certificates) into a single card. */
const buildCards = (list) => {
    const cards = [];
    const groups = new Map();
    for (const cert of list) {
        if (cert.group && CREDENTIAL_GROUPS[cert.group]) {
            if (!groups.has(cert.group)) {
                const card = { type: "group", id: cert.group, ...CREDENTIAL_GROUPS[cert.group], members: [] };
                groups.set(cert.group, card);
                cards.push(card);
            }
            groups.get(cert.group).members.push(cert);
        } else {
            cards.push({ type: "single", ...cert, members: [cert] });
        }
    }
    return cards.sort(
        (a, b) =>
            Number(Boolean(b.featured)) - Number(Boolean(a.featured)) ||
            (a.rank ?? 99) - (b.rank ?? 99) ||
            String(b.issued ?? "").localeCompare(String(a.issued ?? ""))
    );
};

const formatIssued = (value) => {
    if (!value) return null;
    const [y, m] = String(value).split("-");
    if (!m) return y;
    return new Date(Number(y), Number(m) - 1, 1).toLocaleDateString("en-GB", { month: "short", year: "numeric" });
};


const CertCard = ({ cert, onView }) => {
    const issued = formatIssued(cert.issued);
    return (
        <article className="ccard" data-reveal>
            <div className="ccard__thumb" onClick={onView} aria-hidden="true">
                {cert.thumbnail ? (
                    <img src={cert.thumbnail} alt="" loading="lazy" decoding="async" />
                ) : (
                    <span className="ccard__thumb-fallback">
                        <Award size={32} strokeWidth={1.5} />
                    </span>
                )}
            </div>
            <div className="ccard__body">
                <div className="ccard__meta">
                    <span className="ccard__kind">{CREDENTIAL_KINDS[cert.kind] ?? cert.kind}</span>
                    {cert.verified && (
                        <span className="ccard__verified">
                            <ShieldCheck size={14} aria-hidden="true" /> Verified with issuer
                        </span>
                    )}
                </div>
                <h3 className="ccard__title">{cert.title}</h3>
                <p className="ccard__issuer">
                    {cert.issuer}
                    {issued && <span> · {issued}</span>}
                </p>
                {cert.detail && <p className="ccard__detail">{cert.detail}</p>}
                {cert.skills?.length > 0 && (
                    <ul className="ccard__skills" aria-label="Skills covered">
                        {cert.skills.slice(0, 4).map((s) => (
                            <li key={s} className="chip">{s}</li>
                        ))}
                    </ul>
                )}
                <div className="ccard__actions">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={onView}>
                        <Eye size={15} aria-hidden="true" /> View certificate
                        <span className="sr-only">: {cert.title}</span>
                    </button>
                    {cert.verifyUrl && (
                        <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost btn-sm">
                            <ExternalLink size={15} aria-hidden="true" /> Verify
                            <span className="sr-only"> {cert.title} on the issuer's site (opens in a new tab)</span>
                        </a>
                    )}
                </div>
            </div>
        </article>
    );
};

const GroupCard = ({ group, onView }) => {
    const [showAll, setShowAll] = useState(false);
    const isPhone = useMediaQuery("(max-width: 640px)");
    const preview = isPhone ? SUBJECTS_PREVIEW_PHONE : SUBJECTS_PREVIEW;
    const issued = formatIssued(group.issued);
    const subjects = showAll ? group.members : group.members.slice(0, preview);
    const hidden = group.members.length - preview;
    return (
        <article className="ccard ccard--group" data-reveal>
            <div className="ccard__thumb ccard__thumb--stack" onClick={() => onView(0)} aria-hidden="true">
                {group.thumbnail ? (
                    <img src={group.thumbnail} alt="" loading="lazy" decoding="async" width="476" height="640" />
                ) : (
                    <span className="ccard__thumb-fallback">
                        <Award size={32} strokeWidth={1.5} />
                    </span>
                )}
                <span className="ccard__count">{group.members.length} certificates</span>
            </div>
            <div className="ccard__body">
                <div className="ccard__meta">
                    <span className="ccard__kind">{CREDENTIAL_KINDS[group.kind] ?? group.kind}</span>
                </div>
                <h3 className="ccard__title">{group.title}</h3>
                <p className="ccard__issuer">
                    {group.issuer}
                    {issued && <span> · {issued}</span>}
                    <span> · {group.members.length} subjects</span>
                </p>
                {group.note && <p className="ccard__detail">{group.note}</p>}
                <ul className="ccard__subjects" aria-label="Certified subjects">
                    {subjects.map((m) => (
                        <li key={m.id}>
                            <button
                                type="button"
                                className="ccard__subject"
                                onClick={() => onView(group.members.indexOf(m))}
                                aria-label={`View certificate: ${m.subject}`}
                            >
                                {m.subject}
                            </button>
                        </li>
                    ))}
                    {hidden > 0 && (
                        <li>
                            <button type="button" className="ccard__subject ccard__subject--more" onClick={() => setShowAll((v) => !v)} aria-expanded={showAll}>
                                {showAll ? "Show fewer" : `+${hidden} more`}
                            </button>
                        </li>
                    )}
                </ul>
                <div className="ccard__actions">
                    <button type="button" className="btn btn-secondary btn-sm" onClick={() => onView(0)}>
                        <Eye size={15} aria-hidden="true" /> View certificates
                    </button>
                </div>
            </div>
        </article>
    );
};

const CertificateViewer = ({ list, index, onClose, onNavigate }) => {
    const cert = index === null ? null : list[index];
    const [zoomed, setZoomed] = useState(false);
    const hasMany = list.length > 1;

    const go = (delta) => {
        setZoomed(false);
        onNavigate((index + delta + list.length) % list.length);
    };

    const onKeyDown = (e) => {
        if (!hasMany || e.target.closest?.("input, textarea")) return;
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
    };

    const issued = cert ? formatIssued(cert.issued) : null;

    return (
        <Modal
            open={Boolean(cert)}
            onClose={() => {
                setZoomed(false);
                onClose();
            }}
            onKeyDown={onKeyDown}
            size="lg"
            title={cert?.title ?? ""}
            subtitle={cert ? `${cert.issuer}${issued ? ` · Issued ${issued}` : ""}${cert.redacted ? " · Display copy, serial number removed" : ""}` : ""}
            footer={
                cert && (
                    <>
                        {hasMany && (
                            <div className="cviewer__nav">
                                <button type="button" className="icon-btn" onClick={() => go(-1)} aria-label="Previous certificate">
                                    <ChevronLeft size={18} aria-hidden="true" />
                                </button>
                                <span className="cviewer__count" aria-live="polite">
                                    {index + 1} / {list.length}
                                </span>
                                <button type="button" className="icon-btn" onClick={() => go(1)} aria-label="Next certificate">
                                    <ChevronRight size={18} aria-hidden="true" />
                                </button>
                            </div>
                        )}
                        {cert.display?.type === "image" && (
                            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setZoomed((z) => !z)} aria-pressed={zoomed}>
                                {zoomed ? <ZoomOut size={16} aria-hidden="true" /> : <ZoomIn size={16} aria-hidden="true" />}
                                {zoomed ? "Fit to screen" : "Zoom in"}
                            </button>
                        )}
                        {cert.display?.src && (
                            <a href={cert.display.src} target="_blank" rel="noopener noreferrer" className="btn btn-secondary btn-sm">
                                <FileText size={16} aria-hidden="true" /> Open full size
                            </a>
                        )}
                        {cert.verifyUrl && (
                            <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary btn-sm">
                                <ExternalLink size={16} aria-hidden="true" /> Verify credential
                            </a>
                        )}
                    </>
                )
            }
        >
            {cert && (
                <div className={`cviewer ${zoomed ? "is-zoomed" : ""}`}>
                    {cert.display?.type === "image" && (
                        <div className="cviewer__stage" tabIndex={zoomed ? 0 : -1} aria-label={zoomed ? "Zoomed certificate, scroll to pan" : undefined}>
                            <img
                                src={cert.display.src}
                                alt={`${cert.title} issued by ${cert.issuer}`}
                                width={cert.display.width}
                                height={cert.display.height}
                                decoding="async"
                                onClick={() => setZoomed((z) => !z)}
                            />
                        </div>
                    )}
                    {cert.display?.type === "pdf" && (
                        <object data={`${cert.display.src}#view=FitH`} type="application/pdf" className="cviewer__pdf" aria-label={`${cert.title} (PDF)`}>
                            <p className="cviewer__fallback">
                                Your browser can't show the PDF here.{" "}
                                <a href={cert.display.src} target="_blank" rel="noopener noreferrer">Open the certificate PDF</a>.
                            </p>
                        </object>
                    )}
                    {cert.detail && <p className="cviewer__id">{cert.detail}</p>}
                    {cert.credentialId && (
                        <p className="cviewer__id">
                            Credential ID: <code>{cert.credentialId}</code>
                        </p>
                    )}
                </div>
            )}
        </Modal>
    );
};

/**
 * Certifications & Qualifications. Renders nothing until at least one credential
 * in src/data/certifications.js is approved, so no placeholder ever ships.
 */
const Certifications = () => {
    const list = publishedCertifications;
    const [category, setCategory] = useState("all");
    const [showAll, setShowAll] = useState(false);
    const [viewIndex, setViewIndex] = useState(null);

    const [viewList, setViewList] = useState([]);
    const cards = useMemo(() => buildCards(list), [list]);
    const categories = useMemo(() => [...new Set(cards.map((c) => c.category).filter(Boolean))], [cards]);
    const filtered = useMemo(() => (category === "all" ? cards : cards.filter((c) => c.category === category)), [cards, category]);

    if (!list.length) return null;

    const shown = showAll ? filtered : filtered.slice(0, FEATURED_LIMIT);
    const total = list.length;
    const openViewer = (members, i) => {
        setViewList(members);
        setViewIndex(i);
    };

    return (
        <section id="certifications" className="section certs" aria-labelledby="certs-title">
            <div className="container">
            <SectionHeading
                id="certs-title"
                index="04"
                label="Certifications"
                title="Qualifications behind the work."
                lede={`${total} credentials: my diploma in software engineering, Aptech trainer certifications and professional development. Display copies have serial numbers removed.`}
            />

            {categories.length > 1 && cards.length > FEATURED_LIMIT && (
                <div className="filters certs__filters" role="group" aria-label="Filter credentials by category">
                    {["all", ...categories].map((c) => (
                        <button
                            key={c}
                            type="button"
                            className={`filter-btn ${category === c ? "is-active" : ""}`}
                            aria-pressed={category === c}
                            onClick={() => {
                                setCategory(c);
                                setShowAll(false);
                            }}
                        >
                            {c === "all" ? "All" : c}
                        </button>
                    ))}
                </div>
            )}

            <div className="cgrid">
                {shown.map((card) =>
                    card.type === "group" ? (
                        <GroupCard key={card.id} group={card} onView={(i) => openViewer(card.members, i)} />
                    ) : (
                        <CertCard key={card.id} cert={card} onView={() => openViewer(card.members, 0)} />
                    )
                )}
            </div>

            {filtered.length > FEATURED_LIMIT && (
                <div className="certs__more">
                    <button type="button" className="btn btn-secondary" onClick={() => setShowAll((s) => !s)} aria-expanded={showAll}>
                        {showAll ? "Show fewer" : `Show all ${filtered.length}`}
                    </button>
                </div>
            )}

            </div>
            <CertificateViewer list={viewList} index={viewIndex} onClose={() => setViewIndex(null)} onNavigate={setViewIndex} />
        </section>
    );
};

export default Certifications;
