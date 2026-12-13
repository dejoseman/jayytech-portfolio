#!/usr/bin/env node
/**
 * GitHub metadata sync + repository review.
 * ---------------------------------------------------------------------------
 * Usage:
 *   node scripts/sync-github.mjs           # refresh src/data/github-metadata.json
 *   node scripts/sync-github.mjs --check   # only report; exit 1 if repos need review
 *
 * What it does:
 *   1. Lists every public repository of GITHUB_USER (all pages).
 *   2. Writes factual metadata (URL, language, licence, last push, archived flag)
 *      for the repositories already in src/data/projects.js.
 *   3. Prints repositories that are neither in the registry nor in EXCLUDED_REPOS,
 *      so they can be reviewed before anything is published.
 *   4. Warns about registry entries whose repository no longer exists.
 *
 * It never publishes a new project and never edits descriptions: curated content
 * stays in src/data/projects.js. If GitHub is unreachable or rate-limited, the
 * existing metadata file is left untouched and the site still builds.
 *
 * Optional: set GITHUB_TOKEN (a fine-grained token with *public repository
 * read-only* access) to raise the API rate limit. The token is read from the
 * environment only. It is never written to disk and never reaches the frontend.
 */
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const GITHUB_USER = process.env.GITHUB_USER || "dejoseman";
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT_FILE = path.join(ROOT, "src/data/github-metadata.json");
const CHECK_ONLY = process.argv.includes("--check");

const headers = {
    Accept: "application/vnd.github+json",
    "User-Agent": `${GITHUB_USER}-portfolio-sync`,
    "X-GitHub-Api-Version": "2022-11-28",
};
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function fetchAllRepos() {
    const repos = [];
    for (let page = 1; page <= 20; page++) {
        const url = `https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&page=${page}&type=owner&sort=pushed`;
        const res = await fetch(url, { headers, signal: AbortSignal.timeout(15000) });
        if (res.status === 403 || res.status === 429) {
            const reset = res.headers.get("x-ratelimit-reset");
            const when = reset ? new Date(Number(reset) * 1000).toISOString() : "later";
            throw new Error(`GitHub rate limit reached; try again after ${when} or set GITHUB_TOKEN.`);
        }
        if (!res.ok) throw new Error(`GitHub API responded ${res.status} ${res.statusText}`);
        const batch = await res.json();
        repos.push(...batch);
        if (batch.length < 100) break;
    }
    // Defensive de-duplication (pages can shift while being read)
    return [...new Map(repos.map((r) => [r.name, r])).values()];
}

async function main() {
    const { projects, EXCLUDED_REPOS } = await import(pathToFileURL(path.join(ROOT, "src/data/projects.js")).href);
    const registered = new Set(projects.map((p) => p.repo).filter(Boolean));
    const excluded = new Set(Object.keys(EXCLUDED_REPOS));

    let repos;
    try {
        repos = await fetchAllRepos();
    } catch (err) {
        console.warn(`⚠ Could not reach GitHub: ${err.message}`);
        const exists = await readFile(OUT_FILE, "utf8").then(() => true, () => false);
        if (!exists && !CHECK_ONLY) {
            // The site imports this file, so make sure an (empty) one exists
            await writeFile(OUT_FILE, JSON.stringify({ generatedAt: null, user: GITHUB_USER, repos: {}, missing: [] }, null, 2) + "\n");
            console.warn("  Wrote an empty metadata file; project cards fall back to plain repository links.");
        } else {
            console.warn("  Existing metadata was left unchanged; the site will build with it.");
        }
        process.exit(0);
    }

    const byName = new Map(repos.map((r) => [r.name, r]));
    const toReview = repos.filter((r) => !registered.has(r.name) && !excluded.has(r.name));
    const missing = [...registered].filter((name) => !byName.has(name));

    console.log(`Found ${repos.length} public repositories for ${GITHUB_USER}.`);
    if (toReview.length) {
        console.log(`\n${toReview.length} repositor${toReview.length === 1 ? "y needs" : "ies need"} review (not published):`);
        for (const r of toReview) {
            console.log(`  • ${r.name}${r.fork ? " (fork)" : ""}${r.archived ? " (archived)" : ""} — ${r.html_url}`);
            if (r.description) console.log(`      ${r.description}`);
        }
        console.log("  → Add an entry to src/data/projects.js, or list it in EXCLUDED_REPOS with a reason.");
    }
    if (missing.length) {
        console.log(`\n⚠ In the registry but not found on GitHub (renamed, deleted or made private): ${missing.join(", ")}`);
        console.log("  The site will hide their GitHub button until this is resolved.");
    }

    if (CHECK_ONLY) {
        process.exit(toReview.length || missing.length ? 1 : 0);
    }

    const metadata = {
        generatedAt: new Date().toISOString(),
        user: GITHUB_USER,
        repos: Object.fromEntries(
            [...registered]
                .filter((name) => byName.has(name))
                .sort()
                .map((name) => {
                    const r = byName.get(name);
                    return [
                        name,
                        {
                            url: r.html_url,
                            language: r.language,
                            license: r.license?.spdx_id && r.license.spdx_id !== "NOASSERTION" ? r.license.spdx_id : null,
                            pushedAt: r.pushed_at,
                            createdAt: r.created_at,
                            archived: r.archived,
                            fork: r.fork,
                        },
                    ];
                })
        ),
        missing,
    };

    const previous = await readFile(OUT_FILE, "utf8").catch(() => "");
    const next = JSON.stringify(metadata, null, 2) + "\n";
    await writeFile(OUT_FILE, next);
    console.log(`\n✓ Wrote ${path.relative(ROOT, OUT_FILE)}${previous ? "" : " (new file)"}`);
}

main().catch((err) => {
    console.error(err);
    process.exit(1);
});
