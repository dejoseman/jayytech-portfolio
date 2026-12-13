/**
 * Site-wide identity and links — the single place to change them.
 * Values can be overridden with VITE_* variables in .env / Vercel.
 */
const env = import.meta.env;

export const SITE = {
    personName: "Okechukwu Joseph",
    brand: "JayyTech",
    title: "Full-Stack Developer & Software Engineer",
    location: "Asaba, Delta State, Nigeria",
    locationShort: "Asaba, Nigeria",
    url: "https://jayytech-portfolio7.vercel.app/",
    github: env.VITE_GITHUB_URL || "https://github.com/dejoseman",
    githubHandle: "dejoseman",
    linkedin: env.VITE_LINKEDIN_URL || "https://www.linkedin.com/in/okechukwu-joseph",
    email: env.VITE_CONTACT_EMAIL || "jayytech77@gmail.com",
    emailjs: {
        serviceId: env.VITE_EMAILJS_SERVICE_ID || "",
        templateId: env.VITE_EMAILJS_TEMPLATE_ID || "",
        publicKey: env.VITE_EMAILJS_PUBLIC_KEY || "",
    },
    // Keep false until the owner confirms which CV PDF is current
    hasResume: env.VITE_HAS_RESUME === "true",
};

export const isEmailJSConfigured = Boolean(SITE.emailjs.serviceId && SITE.emailjs.templateId && SITE.emailjs.publicKey);

export const scrollBehavior = () =>
    typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
