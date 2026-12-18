import fs from "fs";
import path from "path";
import { remark } from "remark";
import remarkRehype from "remark-rehype";
import rehypeExternalLinks from "rehype-external-links";
import rehypeStringify from "rehype-stringify";
import apps from "@/data/apps.json";

const appsDirectory = path.join(process.cwd(), "src/content/apps");

export function getAllApps() {
    return apps;
}

export function getApp(slug) {
    return apps.find((app) => app.slug === slug) ?? null;
}

export function getAllAppSlugs() {
    return apps.map((app) => ({ params: { slug: app.slug } }));
}

export function getAppsWithPrivacyPolicy() {
    return apps
        .filter((app) => app.privacyPolicy)
        .map((app) => ({ params: { slug: app.slug } }));
}

// The policy's first heading is the page title, and the first "Effective date" line is shown
// under it, so both are lifted out of the markdown before it is rendered.
export async function getPrivacyPolicy(slug) {
    const app = getApp(slug);
    const fullPath = path.join(appsDirectory, slug, app.privacyPolicy);
    let markdown = fs.readFileSync(fullPath, "utf8");

    const titleMatch = markdown.match(/^#\s+(.+)$/m);
    const title = titleMatch ? titleMatch[1].trim() : `Privacy Policy for ${app.name}`;
    if (titleMatch) markdown = markdown.replace(titleMatch[0], "");

    const dateMatch = markdown.match(/^\*\*Effective date:\*\*\s*(.+)$/m);
    const effectiveDate = dateMatch ? dateMatch[1].trim() : null;
    if (dateMatch) markdown = markdown.replace(dateMatch[0], "");

    const processed = await remark()
        .use(remarkRehype)
        .use(rehypeExternalLinks, { target: "_blank", rel: ["noopener", "noreferrer"] })
        .use(rehypeStringify)
        .process(markdown);

    return { title, effectiveDate, contentHtml: processed.toString() };
}
