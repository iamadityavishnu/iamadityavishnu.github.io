import Link from "next/link";
import Head from "next/head";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, ShieldCheck } from "lucide-react";
import Layout from "@/components/Layout";
import { getAllAppSlugs, getApp } from "@/lib/apps";

const SITE_URL = "https://iamadityavishnu.github.io";

export async function getStaticPaths() {
    return { paths: getAllAppSlugs(), fallback: false };
}

export async function getStaticProps({ params }) {
    return { props: { app: getApp(params.slug) } };
}

export default function AppPage({ app }) {
    const url = `${SITE_URL}/apps/${app.slug}/`;
    const title = `${app.name}: ${app.tagline.replace(/\.$/, "")} — Aditya Vishnu`;
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: app.name,
        description: app.summary,
        url,
        operatingSystem: app.platform,
        applicationCategory: "UtilitiesApplication",
        offers: { "@type": "Offer", price: "0", priceCurrency: "INR" },
        author: { "@type": "Person", name: "Aditya Vishnu", url: SITE_URL },
    };

    return (
        <Layout>
            <Head>
                <title>{title}</title>
                <meta name="description" content={app.summary} />
                <link rel="canonical" href={url} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={app.summary} />
                <meta property="og:image" content={`${SITE_URL}/og-default.jpg`} />
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={app.summary} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>
            <main className="max-w-5xl mx-auto px-6 py-20">
                <Link
                    href="/apps"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-primary transition-colors uppercase tracking-widest mb-12"
                >
                    <ArrowLeft className="h-4 w-4" />
                    All apps
                </Link>

                {/* Hero */}
                <section className="mb-20">
                    <div className="flex flex-wrap items-center gap-3 mb-6">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                            {app.platform} app
                        </span>
                        <span className="w-px h-4 bg-slate-200 dark:bg-slate-700" />
                        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
                            {app.status}
                        </span>
                    </div>
                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none mb-8">
                        {app.name}
                        <span className="text-primary">.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl font-light leading-relaxed mb-10">
                        {app.summary}
                    </p>
                    <div className="flex flex-wrap gap-4">
                        {app.playUrl ? (
                            <a
                                href={app.playUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold hover:bg-primary/90 transition-all uppercase tracking-widest text-sm"
                            >
                                Get it on Google Play
                                <ArrowUpRight className="h-4 w-4" />
                            </a>
                        ) : (
                            <span className="inline-flex items-center gap-2 px-8 py-4 border border-slate-300 dark:border-slate-700 text-slate-500 dark:text-slate-400 font-bold uppercase tracking-widest text-sm">
                                {app.status}
                            </span>
                        )}
                        {app.privacyPolicy && (
                            <Link
                                href={`/apps/${app.slug}/privacy`}
                                className="inline-flex items-center gap-2 px-8 py-4 border border-slate-300 dark:border-slate-700 font-bold hover:border-primary hover:text-primary transition-all uppercase tracking-widest text-sm"
                            >
                                Privacy policy
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        )}
                    </div>
                </section>

                {/* Why */}
                <section className="mb-24">
                    <div className="flex items-center gap-4 mb-12">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">01</span>
                        <h2 className="text-3xl font-bold tracking-tight">Why</h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>
                    <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-light leading-relaxed max-w-3xl">
                        {app.description}
                    </p>
                </section>

                {/* Features */}
                <section className="mb-24">
                    <div className="flex items-center gap-4 mb-12">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">02</span>
                        <h2 className="text-3xl font-bold tracking-tight">What it does</h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                        {app.features.map((feature) => (
                            <div key={feature.title} className="bg-background-light dark:bg-background-dark p-8">
                                <h3 className="text-xl font-extrabold mb-3">{feature.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                                    {feature.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Privacy */}
                <section className="mb-24">
                    <div className="flex items-center gap-4 mb-12">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">03</span>
                        <h2 className="text-3xl font-bold tracking-tight">Your data</h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>
                    <div className="editorial-grid gap-8 md:gap-12 items-start">
                        <div className="pt-1">
                            <ShieldCheck className="h-8 w-8 text-primary" />
                        </div>
                        <div className="editorial-line w-px bg-slate-200 dark:bg-slate-800 self-stretch"></div>
                        <div>
                            <ul className="space-y-4 mb-8">
                                {app.privacy.map((point) => (
                                    <li key={point} className="flex items-start gap-3 text-lg md:text-xl text-slate-600 dark:text-slate-400 font-light">
                                        <Check className="h-5 w-5 text-primary mt-1.5 shrink-0" />
                                        {point}
                                    </li>
                                ))}
                            </ul>
                            {app.privacyPolicy && (
                                <Link
                                    href={`/apps/${app.slug}/privacy`}
                                    className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors"
                                >
                                    Read the full privacy policy
                                </Link>
                            )}
                        </div>
                    </div>
                </section>

                {/* Disclaimer */}
                <section className="pt-12 border-t border-slate-200 dark:border-slate-800">
                    <p className="text-sm text-slate-400 font-light leading-relaxed max-w-3xl">
                        {app.disclaimer}
                    </p>
                </section>
            </main>
        </Layout>
    );
}
