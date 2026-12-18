import Head from "next/head";
import Layout from "@/components/Layout";
import AppPod from "@/components/AppPod";
import { getAllApps } from "@/lib/apps";

const SITE_URL = "https://iamadityavishnu.github.io";
const appsTitle = "Apps — Aditya Vishnu";
const appsDescription = "Small, private apps I build and publish.";

export async function getStaticProps() {
    return { props: { apps: getAllApps() } };
}

export default function Apps({ apps }) {
    return (
        <Layout>
            <Head>
                <title>{appsTitle}</title>
                <meta name="description" content={appsDescription} />
                <link rel="canonical" href={`${SITE_URL}/apps/`} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={`${SITE_URL}/apps/`} />
                <meta property="og:title" content={appsTitle} />
                <meta property="og:description" content={appsDescription} />
                <meta name="twitter:card" content="summary" />
                <meta name="twitter:title" content={appsTitle} />
                <meta name="twitter:description" content={appsDescription} />
            </Head>
            <main className="max-w-5xl mx-auto px-6 py-20">
                <section className="mb-16">
                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter mb-8 leading-none">
                        Apps<span className="text-primary">.</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl font-light leading-relaxed">
                        {appsDescription}
                    </p>
                </section>

                <div className="space-y-6">
                    {apps.map((app) => (
                        <AppPod key={app.slug} app={app} />
                    ))}
                </div>
            </main>
        </Layout>
    );
}
