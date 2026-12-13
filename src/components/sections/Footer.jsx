import React from "react";
import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { WhatsAppIcon } from "../WhatsApp";
import { whatsappLinkProps } from "../../config/whatsapp";
import { SITE } from "../../config/site";
import logoImg from "../../assets/logo/logo-mark.webp";

const Footer = ({ navItems, onNavigate }) => (
    <footer className="footer">
        <div className="container footer__top">
            <div className="footer__brand">
                <img src={logoImg} alt="" width="40" height="40" className="brand__mark" loading="lazy" />
                <div>
                    <p className="footer__name">{SITE.personName}</p>
                    <p className="footer__role">
                        {SITE.title} · {SITE.brand}
                    </p>
                    <p className="footer__place">{SITE.location}</p>
                </div>
            </div>

            <nav className="footer__nav" aria-label="Footer">
                {navItems.map((item) => (
                    <a
                        key={item.id}
                        href={`#${item.id}`}
                        onClick={(e) => {
                            e.preventDefault();
                            onNavigate(item.id);
                        }}
                    >
                        {item.label}
                    </a>
                ))}
            </nav>

            <div className="footer__social">
                <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="GitHub (opens in a new tab)">
                    <Github size={18} aria-hidden="true" />
                </a>
                <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="icon-btn" aria-label="LinkedIn (opens in a new tab)">
                    <Linkedin size={18} aria-hidden="true" />
                </a>
                <a {...whatsappLinkProps} className="icon-btn" aria-label="WhatsApp (opens in a new tab)">
                    <WhatsAppIcon size={18} />
                </a>
                <a href={`mailto:${SITE.email}`} className="icon-btn" aria-label={`Email ${SITE.email}`}>
                    <Mail size={18} aria-hidden="true" />
                </a>
            </div>
        </div>
        <div className="container footer__bottom">
            <p>
                © {new Date().getFullYear()} {SITE.personName} · {SITE.brand}
            </p>
            <a
                href="#home"
                className="footer__top-link"
                onClick={(e) => {
                    e.preventDefault();
                    onNavigate("home");
                }}
            >
                Back to top <ArrowUp size={14} aria-hidden="true" />
            </a>
        </div>
    </footer>
);

export default Footer;
