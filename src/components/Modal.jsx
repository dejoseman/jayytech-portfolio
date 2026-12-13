import React, { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import "./Modal.css";

const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, object, [tabindex]:not([tabindex="-1"])';

/**
 * Accessible dialog used by project details and the certificate viewer.
 * - Focus moves into the dialog, is trapped while open, and returns on close.
 * - Esc and the backdrop close it; page scroll is locked while open.
 * - `onKeyDown` lets a caller add shortcuts (e.g. arrow keys) without losing these.
 */
const Modal = ({ open, onClose, title, subtitle, children, footer, size = "md", onKeyDown, labelledBy }) => {
    const panelRef = useRef(null);
    const closeRef = useRef(null);
    const autoId = useId();
    const titleId = labelledBy || `${autoId}-title`;

    useEffect(() => {
        if (!open) return undefined;
        const previouslyFocused = document.activeElement;
        document.body.classList.add("no-scroll");
        const frame = requestAnimationFrame(() => closeRef.current?.focus());

        return () => {
            cancelAnimationFrame(frame);
            document.body.classList.remove("no-scroll");
            if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus({ preventScroll: true });
        };
    }, [open]);

    if (!open) return null;

    const handleKeyDown = (e) => {
        if (e.key === "Escape") {
            e.stopPropagation();
            onClose();
            return;
        }
        if (e.key === "Tab" && panelRef.current) {
            const nodes = [...panelRef.current.querySelectorAll(FOCUSABLE)].filter(
                (n) => n.offsetParent !== null || n === document.activeElement
            );
            if (!nodes.length) return;
            const first = nodes[0];
            const last = nodes[nodes.length - 1];
            if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
            } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
            }
            return;
        }
        onKeyDown?.(e);
    };

    return createPortal(
        <div className="jt-modal" onKeyDown={handleKeyDown}>
            <div className="jt-modal__backdrop" onClick={onClose} aria-hidden="true" />
            <div
                ref={panelRef}
                className={`jt-modal__panel jt-modal__panel--${size}`}
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
            >
                <header className="jt-modal__header">
                    <div className="jt-modal__heading">
                        <h2 id={titleId} className="jt-modal__title">{title}</h2>
                        {subtitle && <p className="jt-modal__subtitle">{subtitle}</p>}
                    </div>
                    <button ref={closeRef} type="button" className="icon-btn jt-modal__close" onClick={onClose} aria-label="Close dialog">
                        <X size={20} aria-hidden="true" />
                    </button>
                </header>
                <div className="jt-modal__body" tabIndex={0}>{children}</div>
                {footer && <footer className="jt-modal__footer">{footer}</footer>}
            </div>
        </div>,
        document.body
    );
};

export default Modal;
