import React, { useEffect, useRef } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import ThemeToggle from "../ThemeToggle";
import { WhatsAppIcon } from "../WhatsApp";
import { whatsappLinkProps } from "../../config/whatsapp";
import { SITE } from "../../config/site";
import logoImg from "../../assets/logo/logo-mark.webp";

const Header = ({ navItems, activeSection, scrolled, theme, onToggleTheme, onNavigate, menuOpen, setMenuOpen }) => {
    const drawerRef = useRef(null);
    const menuBtnRef = useRef(null);
    const closeBtnRef = useRef(null);

    // Closed drawer stays out of the tab order and accessibility tree
    useEffect(() => {
        const el = drawerRef.current;
        if (!el) return;
        if (menuOpen) el.removeAttribute("inert");
        else el.setAttribute("inert", "");
    }, [menuOpen]);

    // Open drawer: lock scroll, focus inside, Esc / resize closes, focus returns to the button
    useEffect(() => {
        if (!menuOpen) return undefined;
        document.body.classList.add("no-scroll");
        // Wait until the drawer is visible (it slides in) before moving focus into it
        const focusTimer = window.setTimeout(() => closeBtnRef.current?.focus(), 80);
        const onKey = (e) => {
            if (e.key === "Escape") setMenuOpen(false);
            if (e.key === "Tab" && drawerRef.current) {
                const nodes = [...drawerRef.current.querySelectorAll("a[href], button:not([disabled])")];
                const first = nodes[0];
                const last = nodes[nodes.length - 1];
                if (e.shiftKey && document.activeElement === first) {
                    e.preventDefault();
                    last.focus();
                } else if (!e.shiftKey && document.activeElement === last) {
                    e.preventDefault();
                    first.focus();
                }
            }
        };
        const onResize = () => window.innerWidth > 900 && setMenuOpen(false);
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);
        const btn = menuBtnRef.current;
        return () => {
            window.clearTimeout(focusTimer);
            document.body.classList.remove("no-scroll");
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", onResize);
            btn?.focus({ preventScroll: true });
        };
    }, [menuOpen, setMenuOpen]);

    const link = (item, className) => (
        <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => {
                e.preventDefault();
                onNavigate(item.id);
            }}
            className={`${className} ${activeSection === item.id ? "is-active" : ""}`}
            aria-current={activeSection === item.id ? "location" : undefined}
        >
            {item.label}
        </a>
    );

    return (
        <>
            <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
                <div className="site-header__inner">
                    <a
                        href="#home"
                        className="brand"
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate("home");
                        }}
                        aria-label={`${SITE.brand} ${SITE.personName}, back to top`}
                    >
                        <img src={logoImg} alt="" width="36" height="36" className="brand__mark" />
                        <span className="brand__text">
                            <span className="brand__name">{SITE.brand}</span>
                            <span className="brand__person">{SITE.personName}</span>
                        </span>
                    </a>

                    <nav className="site-nav" aria-label="Primary">
                        {navItems.map((item) => link(item, "site-nav__link"))}
                    </nav>

                    <div className="site-header__actions">
                        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
                        <a
                            href="#contact"
                            className="btn btn-primary btn-sm site-header__cta"
                            onClick={(e) => {
                                e.preventDefault();
                                onNavigate("contact");
                            }}
                        >
                            Let's talk
                        </a>
                        <button
                            ref={menuBtnRef}
                            type="button"
                            className="icon-btn site-header__menu"
                            onClick={() => setMenuOpen(true)}
                            aria-label="Open menu"
                            aria-expanded={menuOpen}
                            aria-controls="mobile-menu"
                        >
                            <Menu size={20} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </header>

            <div className={`drawer-overlay ${menuOpen ? "is-open" : ""}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
            <aside
                id="mobile-menu"
                ref={drawerRef}
                className={`drawer ${menuOpen ? "is-open" : ""}`}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
            >
                <div className="drawer__head">
                    <span className="drawer__title">Menu</span>
                    <button ref={closeBtnRef} type="button" className="icon-btn" onClick={() => setMenuOpen(false)} aria-label="Close menu">
                        <X size={20} aria-hidden="true" />
                    </button>
                </div>
                <nav className="drawer__nav" aria-label="Mobile">
                    {[{ id: "home", label: "Home" }, ...navItems].map((item) => link(item, "drawer__link"))}
                </nav>
                <div className="drawer__foot">
                    <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="row" />
                    <a
                        href="#contact"
                        className="btn btn-primary btn-block"
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate("contact");
                        }}
                    >
                        Let's talk <ArrowUpRight size={16} aria-hidden="true" />
                    </a>
                    <a {...whatsappLinkProps} className="btn btn-secondary btn-block">
                        <WhatsAppIcon size={18} /> WhatsApp
                        <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                </div>
            </aside>
        </>
    );
};

export default Header;
