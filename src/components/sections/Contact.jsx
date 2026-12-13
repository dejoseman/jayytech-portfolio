import React, { useRef, useState } from "react";
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Loader2, Mail, MapPin, Send, TriangleAlert } from "lucide-react";
import { WhatsAppIcon } from "../WhatsApp";
import { whatsappLinkProps, WHATSAPP_DISPLAY } from "../../config/whatsapp";
import { SITE, isEmailJSConfigured } from "../../config/site";

const EMPTY = { name: "", email: "", subject: "", message: "" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const mailtoHref = ({ name, email, subject, message }) =>
    `mailto:${SITE.email}?subject=${encodeURIComponent(subject || "Portfolio enquiry")}&body=${encodeURIComponent(
        `${message}\n\n— ${name}${email ? ` (${email})` : ""}`
    )}`;

const Contact = () => {
    const formRef = useRef(null);
    const [data, setData] = useState(EMPTY);
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState("idle"); // idle | sending | success | error

    const validate = () => {
        const e = {};
        if (!data.name.trim()) e.name = "Please enter your name.";
        if (!data.email.trim()) e.email = "Please enter your email address.";
        else if (!EMAIL_RE.test(data.email)) e.email = "Please enter a valid email address.";
        if (!data.message.trim()) e.message = "Please write a short message.";
        setErrors(e);
        if (Object.keys(e).length) {
            formRef.current?.querySelector(`[name="${Object.keys(e)[0]}"]`)?.focus();
            return false;
        }
        return true;
    };

    const onSubmit = async (ev) => {
        ev.preventDefault();
        if (!validate()) return;

        // No EmailJS keys in this environment: hand the message to the visitor's email app instead
        if (!isEmailJSConfigured) {
            window.location.href = mailtoHref(data);
            return;
        }

        setStatus("sending");
        try {
            const { default: emailjs } = await import("@emailjs/browser");
            await emailjs.sendForm(SITE.emailjs.serviceId, SITE.emailjs.templateId, formRef.current, SITE.emailjs.publicKey);
            setStatus("success");
            setData(EMPTY);
            setErrors({});
        } catch (err) {
            console.error("EmailJS error:", err);
            setStatus("error");
        }
    };

    const onChange = (e) => {
        const { name, value } = e.target;
        setData((d) => ({ ...d, [name]: value }));
        if (errors[name]) setErrors((x) => ({ ...x, [name]: undefined }));
        if (status !== "idle" && status !== "sending") setStatus("idle");
    };

    const field = (name) => ({
        id: `contact-${name}`,
        name,
        value: data[name],
        onChange,
        "aria-invalid": errors[name] ? "true" : undefined,
        "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
    });

    return (
        <section id="contact" className="section contact" aria-labelledby="contact-title">
            <div className="container contact__grid">
                <div className="contact__intro" data-reveal>
                    <p className="section-heading__label">
                        <span className="section-heading__index">07</span>Contact
                    </p>
                    <h2 id="contact-title" className="contact__title">
                        Have a project or a role in mind? Let's talk.
                    </h2>
                    <p className="contact__lede">
                        Tell me about the product, the role or the problem you're solving. WhatsApp is the quickest way to reach me.
                    </p>

                    <ul className="channels">
                        <li>
                            <a {...whatsappLinkProps} className="channel">
                                <span className="channel__icon channel__icon--wa"><WhatsAppIcon size={18} /></span>
                                <span className="channel__text">
                                    <span className="channel__label">WhatsApp</span>
                                    <span className="channel__value">{WHATSAPP_DISPLAY}</span>
                                </span>
                                <ArrowUpRight size={16} className="channel__arrow" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </li>
                        <li>
                            <a href={`mailto:${SITE.email}`} className="channel">
                                <span className="channel__icon"><Mail size={18} aria-hidden="true" /></span>
                                <span className="channel__text">
                                    <span className="channel__label">Email</span>
                                    <span className="channel__value">{SITE.email}</span>
                                </span>
                                <ArrowUpRight size={16} className="channel__arrow" aria-hidden="true" />
                            </a>
                        </li>
                        <li>
                            <a href={SITE.linkedin} target="_blank" rel="noopener noreferrer" className="channel">
                                <span className="channel__icon"><Linkedin size={18} aria-hidden="true" /></span>
                                <span className="channel__text">
                                    <span className="channel__label">LinkedIn</span>
                                    <span className="channel__value">in/okechukwu-joseph</span>
                                </span>
                                <ArrowUpRight size={16} className="channel__arrow" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </li>
                        <li>
                            <a href={SITE.github} target="_blank" rel="noopener noreferrer" className="channel">
                                <span className="channel__icon"><Github size={18} aria-hidden="true" /></span>
                                <span className="channel__text">
                                    <span className="channel__label">GitHub</span>
                                    <span className="channel__value">{SITE.githubHandle}</span>
                                </span>
                                <ArrowUpRight size={16} className="channel__arrow" aria-hidden="true" />
                                <span className="sr-only"> (opens in a new tab)</span>
                            </a>
                        </li>
                    </ul>
                    <p className="contact__location">
                        <MapPin size={15} aria-hidden="true" /> {SITE.location} · working with teams remotely
                    </p>
                </div>

                <form ref={formRef} className="form" onSubmit={onSubmit} noValidate aria-labelledby="form-title" data-reveal>
                    <h3 id="form-title" className="form__title">Send a message</h3>
                    {!isEmailJSConfigured && (
                        <p className="form__note">
                            Sending opens your email app with the message filled in.
                        </p>
                    )}

                    <div aria-live="polite" className="form__status">
                        {status === "success" && (
                            <p className="notice notice--success" role="status">
                                <CheckCircle2 size={18} aria-hidden="true" /> Thanks — your message has been sent. I'll be in touch soon.
                            </p>
                        )}
                        {status === "error" && (
                            <p className="notice notice--error" role="alert">
                                <TriangleAlert size={18} aria-hidden="true" />
                                <span>
                                    The message couldn't be sent. Please <a href={mailtoHref(data)}>email it instead</a> or use WhatsApp.
                                </span>
                            </p>
                        )}
                    </div>

                    <div className="form__row">
                        <div className="field">
                            <label htmlFor="contact-name">Name</label>
                            <input type="text" autoComplete="name" required {...field("name")} />
                            {errors.name && <span id="contact-name-error" className="field__error">{errors.name}</span>}
                        </div>
                        <div className="field">
                            <label htmlFor="contact-email">Email</label>
                            <input type="email" inputMode="email" autoComplete="email" required {...field("email")} />
                            {errors.email && <span id="contact-email-error" className="field__error">{errors.email}</span>}
                        </div>
                    </div>
                    <div className="field">
                        <label htmlFor="contact-subject">
                            Subject <span className="field__optional">(optional)</span>
                        </label>
                        <input type="text" {...field("subject")} />
                    </div>
                    <div className="field">
                        <label htmlFor="contact-message">Message</label>
                        <textarea rows={5} required {...field("message")} />
                        {errors.message && <span id="contact-message-error" className="field__error">{errors.message}</span>}
                    </div>
                    <button type="submit" className="btn btn-primary btn-lg btn-block" disabled={status === "sending"}>
                        {status === "sending" ? (
                            <>
                                <Loader2 size={18} className="spin" aria-hidden="true" /> Sending…
                            </>
                        ) : (
                            <>
                                <Send size={17} aria-hidden="true" /> {isEmailJSConfigured ? "Send message" : "Send via email"}
                            </>
                        )}
                    </button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
