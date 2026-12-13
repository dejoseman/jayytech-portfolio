import React from "react";
import { Briefcase, GraduationCap } from "lucide-react";
import SectionHeading from "./SectionHeading";
import { experience, services } from "../../data/profile";

export const Experience = () => (
    <section id="experience" className="section" aria-labelledby="experience-title">
        <div className="container">
            <SectionHeading
                id="experience-title"
                index="05"
                label="Experience"
                title="Where I've worked, taught and trained."
                lede="Taken from my CV. Dates are shown exactly as recorded there."
            />
            <ol className="timeline">
                {experience.map((item, i) => (
                    <li key={`${item.role}-${item.period}`} className="timeline__row" data-reveal style={{ "--reveal-i": i % 3 }}>
                        <p className="timeline__period">{item.period}</p>
                        <div className="timeline__body">
                            <h3 className="timeline__role">{item.role}</h3>
                            <p className="timeline__org">
                                {item.type === "education" ? (
                                    <GraduationCap size={15} aria-hidden="true" />
                                ) : (
                                    <Briefcase size={15} aria-hidden="true" />
                                )}
                                {item.org}
                                <span className="sr-only">{item.type === "education" ? " (education)" : " (work)"}</span>
                            </p>
                            <p className="timeline__desc">{item.desc}</p>
                        </div>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);

export const Services = () => (
    <section id="services" className="section section--alt" aria-labelledby="services-title">
        <div className="container">
            <SectionHeading
                id="services-title"
                index="06"
                label="Services"
                title="How I can help your team or business."
                lede="Every service here is backed by work you can inspect above."
            />
            <ol className="services">
                {services.map((s, i) => (
                    <li key={s.title} className="service" data-reveal style={{ "--reveal-i": i }}>
                        <span className="service__index" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                        <h3 className="service__title">{s.title}</h3>
                        <p className="service__desc">{s.desc}</p>
                        <p className="service__proof">
                            <span>Evidence:</span> {s.proof}
                        </p>
                    </li>
                ))}
            </ol>
        </div>
    </section>
);
