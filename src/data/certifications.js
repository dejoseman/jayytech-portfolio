/**
 * CERTIFICATIONS & QUALIFICATIONS REGISTRY
 * ---------------------------------------------------------------------------
 * Only credentials that have been checked against the original document AND
 * approved for publication belong here. The Certifications section and its
 * navigation link stay hidden while this list is empty, so the site never shows
 * placeholder credentials.
 *
 * How to add one (full checklist in docs/MAINTAINING.md):
 *   1. Read the original document and copy its details exactly. Leave a field
 *      null when the document does not state it; never guess.
 *   2. Do the privacy review: student/registration numbers, dates of birth,
 *      addresses, signatures, QR codes or barcodes linking to private records.
 *      If anything sensitive is visible, make a redacted display copy and set
 *      `redacted: true`. The original stays where it is.
 *   3. Put the web-safe display copy in public/certificates/ (WebP image, or a PDF
 *      that you have checked is safe) plus a small thumbnail (~640px wide WebP).
 *      Never link to a private Google Drive file.
 *   4. Add the entry below with `approved: true`.
 *
 * Entry shape:
 * {
 *   id: "aptech-adse-2024",               // unique, URL-safe
 *   title: "Advanced Diploma in Software Engineering", // exactly as printed
 *   issuer: "Aptech Computer Education",
 *   kind: "academic",                     // see CREDENTIAL_KINDS below
 *   category: "Software Engineering",     // grouping shown on the site
 *   issued: "2024-07",                    // YYYY or YYYY-MM as printed; null if absent
 *   expires: null,
 *   credentialId: null,                   // only if safe to publish
 *   verifyUrl: null,                      // only an official issuer verification page
 *   verified: false,                      // true only if checked against the issuer's own verification service
 *   skills: ["Java", "SQL"],
 *   display: { type: "image", src: "/certificates/aptech-adse.webp", width: 1600, height: 1131 },
 *        // or { type: "pdf", src: "/certificates/aptech-adse.pdf" }
 *   thumbnail: "/certificates/thumbs/aptech-adse.webp",
 *   redacted: false,                      // true when the display copy has information removed
 *   group: null,                          // entries sharing a group are shown as one card (e.g. a set of
 *                                         // certificates from one programme); see CREDENTIAL_GROUPS
 *   featured: true,
 *   approved: true,                       // must be true to appear on the site
 * }
 */

export const CREDENTIAL_KINDS = {
    professional: "Professional certification",
    academic: "Academic qualification",
    diploma: "Diploma",
    trainer: "Trainer certification",
    training: "Technical training",
    course: "Course completion",
    development: "Professional development",
    award: "Award",
};

/**
 * Groups render as a single card listing every subject, with a viewer that steps
 * through each certificate. `note` is shown on the card to describe the credential
 * accurately.
 */
export const CREDENTIAL_GROUPS = {
    "aptech-trainer": {
        title: "Aptech Certified Trainer",
        issuer: "Aptech Computer Education",
        kind: "trainer",
        category: "Teaching & Training",
        issued: "2026-06",
        thumbnail: "/certificates/thumbs/aptech-trainer.webp",
        rank: 0, // display order among featured cards (lower first)
        note:
            "Aptech certifies that I am competent to teach each of these subjects, verified through Aptech's internal procedure at the ACE-Onitsha-1 centre. Subject names are Aptech course titles; these are not certifications from the vendors those titles mention (such as Cisco or EC-Council).",
        featured: true,
    },
};

/* Reviewed 2026-12-12 against the original files in Google Drive ("MY APTECH CERTIFICATIONS", 46 files).
   Display copies: serial numbers masked; nothing else altered. Originals are untouched. */

const trainer = (file, skill) => ({
    id: `aptech-trainer-${file}`,
    title: `Aptech Certified Trainer — ${skill}`,
    subject: skill,
    issuer: "Aptech Computer Education",
    kind: "trainer",
    category: "Teaching & Training",
    issued: "2026-06", // 03-Jun-2026 on every certificate in this set
    expires: null,
    credentialId: null, // serial number printed on the certificate; not published
    verifyUrl: null,
    verified: false,
    skills: [skill],
    display: { type: "image", src: `/certificates/aptech-trainer/${file}.webp` },
    thumbnail: null,
    redacted: true,
    group: "aptech-trainer",
    featured: false,
    approved: true,
});

export const certifications = [
    {
        id: "aptech-adse-2024",
        title: "Advanced Diploma in Software Engineering",
        issuer: "Aptech Computer Education",
        kind: "academic",
        category: "Academic Qualifications",
        issued: "2024-10", // Date of issue 28-Oct-2024; course completed 29 August 2024
        expires: null,
        credentialId: null, // serial number printed on the certificate; not published
        verifyUrl: null,
        verified: false,
        detail: "Completed 29 August 2024 at the ACE-Awka centre with a grade of Credit.",
        skills: ["Software engineering", "Java", "Computer science"],
        display: { type: "image", src: "/certificates/aptech-adse-diploma.webp", width: 1040, height: 1500 },
        thumbnail: "/certificates/thumbs/aptech-adse-diploma.webp",
        rank: 1,
        redacted: true,
        group: null,
        featured: true,
        approved: true,
    },
    {
        id: "coursiv-master-of-chatgpt-2026",
        title: "Master of ChatGPT",
        issuer: "Coursiv",
        kind: "course",
        category: "Professional Development",
        issued: "2026-05", // 1 May 2026
        expires: null,
        credentialId: "V2XE2FGL",
        verifyUrl: null,
        verified: false,
        detail: "Course completion certificate for Coursiv's ChatGPT guide (6 hours).",
        skills: ["ChatGPT", "Prompting", "AI tools"],
        display: { type: "image", src: "/certificates/coursiv-master-of-chatgpt.webp", width: 1287, height: 909 },
        thumbnail: "/certificates/thumbs/coursiv-master-of-chatgpt.webp",
        rank: 2,
        redacted: false,
        group: null,
        featured: true,
        approved: true,
    },
    trainer("javascript", "Javascript"),
    trainer("reactjs", "ReactJS"),
    trainer("node-js", "Node.Js"),
    trainer("mern-stack-development", "Mern Stack Development"),
    trainer("django-python-framework", "Django Python Framework"),
    trainer("python-3-6", "Python (3.6)"),
    trainer("software-engineering", "Software Engineering"),
    trainer("mysql", "MYSQL"),
    trainer("sql-server-2019", "SQL Server 2019"),
    trainer("mongodb-and-cassandra", "MongoDB and Cassandra"),
    trainer("php-v8-x-with-laravel", "PHP (V8.x) with Laravel"),
    trainer("version-control-git", "Version Control (GIT)"),
    trainer("html5", "HTML5"),
    trainer("html-and-css", "Html and CSS"),
    trainer("ui-and-ux-for-responsive-web-design", "UI and UX for Responsive Web Design"),
    trainer("core-and-advanced-java-19-x", "Core and Advanced Java 19.x"),
    trainer("c", "C#"),
    trainer("artificial-intelligence-and-machine-learning", "Artificial Intelligence and Machine Learning"),
    trainer("python-for-data-science", "Python for Data Science"),
    trainer("cloud-computing", "Cloud Computing"),
    trainer("certified-ethical-hacker", "Certified Ethical Hacker"),
    trainer("cisco-certified-cyberops-associate-200-201", "Cisco Certified CyberOps Associate 200-201"),
    trainer("cyber-forensics", "Cyber Forensics"),
    trainer("dart-programming", "Dart Programming"),
    trainer("data-visualization-with-power-bi", "Data Visualization with Power BI"),
    trainer("flutter-and-dart", "Flutter and Dart"),
    trainer("fundamentals-of-java-se-15", "Fundamentals of Java SE 15"),
    trainer("hadoop", "Hadoop"),
    trainer("inferential-statistical-analysis", "Inferential Statistical Analysis"),
    trainer("internet-of-things-iot", "Internet of Things (IOT)"),
    trainer("logic-building-with-c", "Logic Building with C"),
    trainer("ms-office-2019", "MS Office 2019"),
    trainer("office-2013", "Office 2013"),
    trainer("oops-with-c", "OOPs with C++"),
    trainer("php", "PHP"),
    trainer("programming-fundamentals", "Programming Fundamentals"),
    trainer("programming-principles-and-techniques", "Programming Principles and Techniques"),
    trainer("programming-with-python-and-html5-security", "Programming with Python and Html5 Security"),
    trainer("r-programming", "R Programming"),
    trainer("security-in-dotnet", "Security in Dotnet"),
    trainer("tableau", "Tableau"),
    trainer("weka", "WEKA"),
    trainer("xml", "XML"),
];

/** Credentials that are approved for the public site. */
export const publishedCertifications = certifications.filter((c) => c.approved === true);
