import React from "react";
import SectionHeading from "./SectionHeading";
import { aboutStory, atAGlance, principles, skillCategories } from "../../data/profile";

export const About = () => (
    <section id="about" className="section" aria-labelledby="about-title">
        <div className="container">
            <SectionHeading id="about-title" index="02" label="About" title="An engineer who builds — and teaches." />

            <div className="about">
                <div className="about__story">
                    {aboutStory.map((p, i) => (
                        <p key={i} className={i === 0 ? "about__lead" : undefined} data-reveal style={{ "--reveal-i": i }}>
                            {p}
                        </p>
                    ))}

                    <ul className="principles" aria-label="How I work">
                        {principles.map((pr, i) => (
                            <li key={pr.title} className="principle" data-reveal style={{ "--reveal-i": i }}>
                                <span className="principle__title">{pr.title}</span>
                                <span className="principle__text">{pr.text}</span>
                            </li>
                        ))}
                    </ul>
                </div>

                <aside className="glance" aria-labelledby="glance-title" data-reveal>
                    <h3 id="glance-title" className="glance__title">At a glance</h3>
                    <dl className="glance__list">
                        {atAGlance.map((row) => (
                            <div key={row.label} className="glance__row">
                                <dt>{row.label}</dt>
                                <dd>{row.value}</dd>
                            </div>
                        ))}
                    </dl>
                </aside>
            </div>
        </div>
    </section>
);

export const Capabilities = () => (
    <section id="capabilities" className="section section--alt" aria-labelledby="capabilities-title">
        <div className="container">
            <SectionHeading
                id="capabilities-title"
                index="03"
                label="Capabilities"
                title="What I work with, and what I do with it."
            >
                <p className="legend">
                    <span className="legend__item">
                        <span className="evidence-dot evidence-dot--projects" aria-hidden="true" /> Used in my GitHub projects
                    </span>
                    <span className="legend__item">
                        <span className="evidence-dot evidence-dot--training" aria-hidden="true" /> Formal training
                    </span>
                </p>
            </SectionHeading>

            <ul className="caps">
                {skillCategories.map((cat, i) => (
                    <li key={cat.id} className="caps__row" data-reveal style={{ "--reveal-i": i % 3 }}>
                        <div className="caps__head">
                            <h3 className="caps__title">{cat.title}</h3>
                            <p className="caps__summary">{cat.summary}</p>
                        </div>
                        <ul className="caps__tools" aria-label={`${cat.title} tools`}>
                            {cat.items.map((s) => (
                                <li key={s.name} className={`tool tool--${s.evidence}`}>
                                    <span className={`evidence-dot evidence-dot--${s.evidence}`} aria-hidden="true" />
                                    {s.name}
                                    {s.evidence === "training" && <span className="sr-only"> (formal training)</span>}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ul>
        </div>
    </section>
);
