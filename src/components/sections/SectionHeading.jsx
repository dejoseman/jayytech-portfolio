import React from "react";

/** Editorial section heading: numbered label, title and an optional lede beside it. */
const SectionHeading = ({ id, index, label, title, lede, children }) => (
    <header className="section-heading" data-reveal>
        <p className="section-heading__label">
            {index && <span className="section-heading__index">{index}</span>}
            {label}
        </p>
        <h2 id={id} className="section-heading__title">
            {title}
        </h2>
        {(lede || children) && (
            <div className="section-heading__lede">
                {lede && <p>{lede}</p>}
                {children}
            </div>
        )}
    </header>
);

export default SectionHeading;
