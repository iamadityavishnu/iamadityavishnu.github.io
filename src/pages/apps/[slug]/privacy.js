import Link from "next/link";
import Head from "next/head";
import { ArrowLeft } from "lucide-react";
import Layout from "@/components/Layout";
import { getApp, getAppsWithPrivacyPolicy, getPrivacyPolicy } from "@/lib/apps";

const SITE_URL = "https://iamadityavishnu.github.io";

export async function getStaticPaths() {
    return { paths: getAppsWithPrivacyPolicy(), fallback: false };
}

export async function getStaticProps({ params }) {
    const app = getApp(params.slug);
    const policy = await getPrivacyPolicy(params.slug);
    return { props: { app: { slug: app.slug, name: app.name }, policy } };
}

export default function PrivacyPolicy({ app, policy }) {
    const url = `${SITE_URL}/apps/${app.slug}/privacy/`;
    const description = `What ${app.name} stores, where it stores it, and what leaves your phone.`;

    return (
        <Layout>
            <Head>
                <title>{`${policy.title} — Aditya Vishnu`}</title>
                <meta name="description" content={description} />
                <link rel="canonical" href={url} />
                <meta property="og:type" content="article" />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={policy.title} />
                <meta property="og:description" content={description} />
            </Head>
            <main className="max-w-2xl mx-auto px-6 py-20">
                <Link
                    href={`/apps/${app.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors uppercase tracking-widest mb-12"
                >
                    <ArrowLeft className="h-4 w-4" />
                    {app.name}
                </Link>

                <article>
                    <header className="mb-10">
                        <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-6 leading-snug">
                            {policy.title}
                        </h1>
                        {policy.effectiveDate && (
                            <div className="text-sm font-bold uppercase tracking-widest text-slate-400">
                                Effective {policy.effectiveDate}
                            </div>
                        )}
                    </header>

                    <hr className="border-slate-200 dark:border-slate-800 mb-10" />

                    <div
                        className="prose prose-lg prose-slate dark:prose-invert max-w-none
                            [&]:font-[system-ui,_-apple-system,_sans-serif]
                            prose-headings:font-extrabold prose-headings:tracking-tight prose-headings:font-display
                            prose-h2:text-2xl prose-h2:mt-14 prose-h2:mb-4
                            prose-p:leading-[1.85] prose-p:text-slate-700 dark:prose-p:text-slate-300
                            prose-li:text-slate-700 dark:prose-li:text-slate-300 prose-li:leading-[1.85]
                            prose-strong:font-semibold prose-strong:text-slate-900 dark:prose-strong:text-slate-100
                            prose-a:text-primary prose-a:no-underline hover:prose-a:underline"
                        dangerouslySetInnerHTML={{ __html: policy.contentHtml }}
                    />
                </article>
            </main>
        </Layout>
    );
}
