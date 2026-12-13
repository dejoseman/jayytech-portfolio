import React, { useCallback, useEffect, useState } from "react";
import "./portfolio.css";
import useTheme from "../hooks/useTheme";
import useReveal from "../hooks/useReveal";
import { scrollBehavior } from "../config/site";
import { publishedCertifications } from "../data/certifications";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import { About, Capabilities } from "./sections/About";
import { Experience, Services } from "./sections/Experience";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import ProjectShowcase from "./ProjectShowcase";
import Certifications from "./Certifications";
import { FloatingWhatsApp } from "./WhatsApp";

// Navigation follows the page order. Certifications appear only once a credential is approved.
const navItems = [
    { id: "work", label: "Work" },
    { id: "about", label: "About" },
    ...(publishedCertifications.length ? [{ id: "certifications", label: "Certifications" }] : []),
    { id: "experience", label: "Experience" },
    { id: "contact", label: "Contact" },
];

const Portfolio = () => {
    const { theme, toggleTheme } = useTheme();
    const [activeSection, setActiveSection] = useState("home");
    const [menuOpen, setMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [contactVisible, setContactVisible] = useState(false);

    useReveal();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Active section: whichever section crosses a thin band in the middle of the viewport
    useEffect(() => {
        const ids = ["home", "work", "about", "capabilities", "certifications", "experience", "services", "contact"];
        const toNav = { capabilities: "about", services: "experience" };
        const io = new IntersectionObserver(
            (entries) =>
                entries.forEach((e) => {
                    if (e.isIntersecting) setActiveSection(toNav[e.target.id] || e.target.id);
                }),
            { rootMargin: "-45% 0px -50% 0px" }
        );
        ids.forEach((id) => {
            const el = document.getElementById(id);
            if (el) io.observe(el);
        });
        return () => io.disconnect();
    }, []);

    // The floating WhatsApp button steps aside while the contact section (which has its own WhatsApp link) is on screen
    useEffect(() => {
        const el = document.getElementById("contact");
        if (!el) return undefined;
        const io = new IntersectionObserver(([e]) => setContactVisible(e.isIntersecting), { threshold: 0.05 });
        io.observe(el);
        return () => io.disconnect();
    }, []);

    const navigate = useCallback((id) => {
        setMenuOpen(false);
        requestAnimationFrame(() => {
            const el = document.getElementById(id);
            el?.scrollIntoView({ behavior: scrollBehavior(), block: "start" });
            // Move focus for keyboard and screen-reader users without a second scroll
            const heading = el?.querySelector("h1, h2");
            if (heading) {
                heading.setAttribute("tabindex", "-1");
                heading.focus({ preventScroll: true });
            }
        });
    }, []);

    return (
        <div className="site">
            <a href="#main-content" className="skip-link">
                Skip to main content
            </a>

            <Header
                navItems={navItems}
                activeSection={activeSection}
                scrolled={scrolled}
                theme={theme}
                onToggleTheme={toggleTheme}
                onNavigate={navigate}
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
            />

            <main id="main-content">
                <Hero onNavigate={navigate} />
                <ProjectShowcase />
                <About />
                <Capabilities />
                <Certifications />
                <Experience />
                <Services />
                <Contact />
            </main>

            <Footer navItems={navItems} onNavigate={navigate} />

            <FloatingWhatsApp hidden={menuOpen || contactVisible} />
        </div>
    );
};

export default Portfolio;
