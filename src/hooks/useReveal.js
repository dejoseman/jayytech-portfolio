import { useEffect } from "react";

/**
 * Scroll reveal without an animation library.
 * Any element with a `data-reveal` attribute fades/slides in once when it enters
 * the viewport. Elements added later (e.g. "View all projects") are picked up by a
 * MutationObserver. CSS only hides them when <html> has `reveal-ready`, which the
 * boot script sets when IntersectionObserver exists; reduced-motion users see
 * everything immediately (see index.css).
 */
export default function useReveal(rootSelector = "#main-content") {
    useEffect(() => {
        const root = document.querySelector(rootSelector);
        if (!root || !("IntersectionObserver" in window)) return undefined;

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        io.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );

        const observeAll = () => root.querySelectorAll("[data-reveal]:not(.is-visible)").forEach((el) => io.observe(el));
        observeAll();

        const mo = new MutationObserver(observeAll);
        mo.observe(root, { childList: true, subtree: true });

        return () => {
            io.disconnect();
            mo.disconnect();
        };
    }, [rootSelector]);
}
