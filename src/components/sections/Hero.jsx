import React from "react";
import { ArrowRight, Github, Linkedin, MapPin } from "lucide-react";
import { ProfilePhoto } from "../Portrait";
import { SITE } from "../../config/site";
import { projects } from "../../data/projects";
import { publishedCertifications } from "../../data/certifications";
import artLight440 from "../../assets/art/sculpture-light-440.webp";
import artLight880 from "../../assets/art/sculpture-light-880.webp";
import artDark440 from "../../assets/art/sculpture-dark-440.webp";
import artDark880 from "../../assets/art/sculpture-dark-880.webp";
import artLight240 from "../../assets/art/sculpture-light-240.webp";
import artDark240 from "../../assets/art/sculpture-dark-240.webp";
import avatar96 from "../../assets/profile/avatar-96.webp";

// Facts for the proof strip — computed from the data files, never typed by hand
const OWN_SITE = "jayytech-portfolio";
const projectCount = projects.length;
const liveCount = projects.filter((p) => p.liveUrl && p.slug !== OWN_SITE).length;
const trainerCount = publishedCertifications.filter((c) => c.group === "aptech-trainer").length;
const diploma = publishedCertifications.find((c) => c.kind === "academic");

const proof = [
    { value: String(projectCount), label: "public projects", detail: "each described from its code" },
    { value: String(liveCount), label: "live products", detail: "deployed and reachable" },
    diploma && { value: "Diploma", label: "in Software Engineering", detail: `Advanced Diploma · Aptech, ${diploma.issued.slice(0, 4)}` },
    trainerCount > 0 && { value: String(trainerCount), label: "trainer certifications", detail: "Aptech Certified Trainer" },
].filter(Boolean);

const Hero = ({ onNavigate }) => (
    <section id="home" className="hero" aria-labelledby="hero-title">
        <div className="hero__glow" aria-hidden="true" />
        <div className="container hero__grid">
            <div className="hero__copy">
                <p className="hero__eyebrow">
                    <img className="hero__avatar" src={avatar96} alt="" width="44" height="44" />
                    <span className="hero__eyebrow-name">{SITE.personName}</span>
                    <span className="hero__eyebrow-role">{SITE.title}</span>
                </p>

                <h1 id="hero-title" className="hero__title">
                    I build full-stack software, <span className="hero__title-soft">from the database to the interface.</span>
                </h1>

                <p className="hero__lede">
                    I'm a software engineer in {SITE.locationShort}. I design APIs and data models, build fast React
                    interfaces, bring AI into real workflows — and teach software engineering at Aptech.
                </p>

                <div className="hero__actions">
                    <a
                        href="#work"
                        className="btn btn-primary btn-lg"
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate("work");
                        }}
                    >
                        View my work <ArrowRight size={18} aria-hidden="true" />
                    </a>
                    <a
                        href="#contact"
                        className="btn btn-secondary btn-lg"
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate("contact");
                        }}
                    >
                        Let's work together
                    </a>
                </div>

                <div className="hero__meta">
                    <span className="hero__location">
                        <MapPin size={15} aria-hidden="true" /> {SITE.location}
                    </span>
                    <span className="hero__meta-sep" aria-hidden="true" />
                    <span className="hero__socials">
                        <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="GitHub profile (opens in a new tab)">
                            <Github size={18} aria-hidden="true" />
                        </a>
                        <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="icon-link" aria-label="LinkedIn profile (opens in a new tab)">
                            <Linkedin size={18} aria-hidden="true" />
                        </a>
                    </span>
                </div>
            </div>

            <div className="hero__visual">
                <figure className="hero__portrait">
                    <ProfilePhoto
                        className="hero__portrait-img"
                        sizes="(max-width: 640px) 280px, (max-width: 900px) 330px, 380px"
                        priority
                    />
                </figure>
                {/* Original 3D artwork (rendered offline from scripts/art) — decorative */}
                <div className="hero__art" aria-hidden="true">
                    <img
                        className="hero__art-img hero__art-img--light"
                        src={artLight440}
                        srcSet={`${artLight240} 240w, ${artLight440} 440w, ${artLight880} 880w`}
                        sizes="(max-width: 640px) 165px, (max-width: 900px) 210px, 230px"
                        width="440"
                        height="463"
                        alt=""
                        loading="lazy"
                        fetchPriority="low"
                        decoding="async"
                    />
                    <img
                        className="hero__art-img hero__art-img--dark"
                        src={artDark440}
                        srcSet={`${artDark240} 240w, ${artDark440} 440w, ${artDark880} 880w`}
                        sizes="(max-width: 640px) 165px, (max-width: 900px) 210px, 230px"
                        width="440"
                        height="463"
                        alt=""
                        loading="lazy"
                        fetchPriority="low"
                        decoding="async"
                    />
                </div>
            </div>
        </div>

        <div className="container">
            <dl className="proof" aria-label="At a glance">
                {proof.map((item) => (
                    <div key={item.label} className="proof__item">
                        <dt className="proof__label">
                            <span className="proof__value">{item.value}</span> {item.label}
                        </dt>
                        <dd className="proof__detail">{item.detail}</dd>
                    </div>
                ))}
            </dl>
        </div>
    </section>
);

export default Hero;
