import { ExternalLink, ArrowRight, ArrowUpRight } from "lucide-react";
import { SiGithub } from "react-icons/si";
import Image from "next/image";
import Head from "next/head";
import Link from "next/link";
import { useState, useRef } from "react";
import data from "@/data/portfolio.json";
import Layout from "@/components/Layout";
import { getAllPosts } from "@/lib/posts";
import { getAllApps } from "@/lib/apps";
import AppPod from "@/components/AppPod";

const SITE_URL = "https://iamadityavishnu.github.io";
const fullName = `${data.profile.firstName} ${data.profile.lastName}`;
const homeTitle = `${fullName} — Full-stack AI Engineer`;
const homeDescription = `Aditya Vishnu is a Full-stack AI Engineer building intelligent systems at the intersection of AI, IoT, and web technologies.`;

function ExperienceCard({ role }) {
    const [expanded, setExpanded] = useState(false);
    const contentRef = useRef(null);

    return (
        <div className="editorial-grid gap-2 md:gap-12 items-start relative">
            <div className="pt-2">
                <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                    {role.period}
                </span>
                {role.current && (
                    <div className="mt-2 text-xs font-black text-primary uppercase">
                        Current Role
                    </div>
                )}
            </div>
            <div className="editorial-line w-px bg-slate-200 dark:bg-slate-800 self-stretch"></div>
            <div>
                <h3 className="text-2xl md:text-3xl font-extrabold mb-2">
                    {role.title}
                </h3>
                <p className="text-lg md:text-xl text-primary font-medium mb-4">
                    {role.company}
                </p>
                {role.bullets.length > 0 && (
                    <>
                        <div
                            style={{
                                maxHeight: expanded ? contentRef.current?.scrollHeight : 0,
                                overflow: "hidden",
                                transition: "max-height 0.4s ease",
                            }}
                        >
                            <ul ref={contentRef} className="space-y-4 text-slate-600 dark:text-slate-400 text-base md:text-lg font-light leading-relaxed max-w-2xl mb-4">
                                {role.bullets.map((bullet) => (
                                    <li key={bullet} className="flex items-start gap-3">
                                        <ArrowRight className="h-5 w-5 text-primary mt-1 shrink-0" />
                                        {bullet}
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <button
                            onClick={() => setExpanded(!expanded)}
                            className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors mt-2"
                        >
                            {expanded ? "Show less" : "Read more"}
                        </button>
                    </>
                )}
            </div>
        </div>
    );
}

export async function getStaticProps() {
    const posts = getAllPosts();
    const latestPost = posts.length > 0 ? posts[0] : null;
    return { props: { latestPost, posts, apps: getAllApps() } };
}

export default function Home({ latestPost, posts, apps }) {
    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "Person",
        name: "Aditya Vishnu",
        url: SITE_URL,
        email: data.profile.email,
        jobTitle: "Full-stack AI Engineer",
        description: "Aditya Vishnu is a Full-stack AI Engineer building intelligent systems at the intersection of AI, IoT, and web technologies.",
        image: `${SITE_URL}/profile.jpg`,
        sameAs: [
            data.profile.social.github,
            data.profile.social.linkedin,
            SITE_URL,
            "https://merriments.in",
        ],
        knowsAbout: [
            "Generative AI",
            "Agentic AI",
            "Retrieval-Augmented Generation",
            "Large Language Models",
            "IoT",
            "Deep Learning",
            "Full-stack Web Development",
            "Python",
            "Next.js",
        ],
        worksFor: {
            "@type": "Organization",
            name: "Thinking Code Technologies Pvt. Ltd.",
        },
        alumniOf: [
            {
                "@type": "EducationalOrganization",
                name: "Digital University Kerala",
            },
            {
                "@type": "EducationalOrganization",
                name: "APJ Abdul Kalam Technological University",
            },
        ],
    };

    return (
        <Layout>
            <Head>
                <title>{homeTitle}</title>
                <meta name="description" content={homeDescription} />
                <meta name="keywords" content="Aditya Vishnu, Full-stack AI Engineer, AI Engineer India, iamadityavishnu" />
                <meta name="author" content="Aditya Vishnu" />
                <link rel="canonical" href={SITE_URL} />
                <meta property="og:type" content="website" />
                <meta property="og:url" content={SITE_URL} />
                <meta property="og:title" content={homeTitle} />
                <meta property="og:description" content={homeDescription} />
                <meta property="og:image" content={`${SITE_URL}/profile.jpg`} />
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={homeTitle} />
                <meta name="twitter:description" content={homeDescription} />
                <meta name="twitter:image" content={`${SITE_URL}/profile.jpg`} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </Head>
            <main className="max-w-5xl mx-auto px-6 py-20">
                {/* Hero Section */}
                <section className="mb-16">
                    <div className="flex items-center gap-8 md:gap-12 mb-6">
                        <div className="shrink-0 border border-slate-200 dark:border-slate-800 overflow-hidden w-24 md:w-36">
                            <Image
                                src="/profile.jpg"
                                alt={`${data.profile.firstName} ${data.profile.lastName}`}
                                width={192}
                                height={256}
                                className="w-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                                priority
                            />
                        </div>
                        <h1 className="text-6xl md:text-8xl font-extrabold tracking-tighter leading-none">
                            {data.profile.firstName} <br />
                            <span className="text-primary">
                                {data.profile.lastName}.
                            </span>
                        </h1>
                    </div>
                    <p className="text-xl md:text-2xl text-slate-500 dark:text-slate-400 max-w-2xl font-light leading-relaxed mb-5">
                        {data.profile.tagline}
                    </p>
                    <a
                        href="https://merriments.in"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 transition-colors group"
                    >
                        <style>{`
                            @keyframes logo-spin {
                                from { transform: rotate(0deg); }
                                to   { transform: rotate(360deg); }
                            }
                            @keyframes logo-petal-scale {
                                0%, 100% { transform: scale(1); }
                                33%      { transform: scale(1.25); }
                                66%      { transform: scale(0.9); }
                            }
                        `}</style>
                        <svg
                            viewBox="-3 -3 30 30"
                            xmlns="http://www.w3.org/2000/svg"
                            aria-label="Building"
                            className="h-4 w-4 shrink-0"
                            style={{ animation: "logo-spin 2s linear infinite", transformOrigin: "center" }}
                        >
                            {[0, 120, 240].map((deg, i) => (
                                <g key={deg} transform={`rotate(${deg} 12 12)`}>
                                    <g
                                        fill="none"
                                        strokeWidth={1.5}
                                        strokeLinejoin="round"
                                        style={{
                                            transformOrigin: "12px 12px",
                                            animation: "logo-petal-scale 1.5s ease-in-out infinite",
                                            animationDelay: `${i * 0.5}s`,
                                            stroke: "#f97316",
                                        }}
                                    >
                                        <path d="M11.4 11.2 C6 8 7 2 12 3 C17 2 18 8 12.6 11.2 C12.2 11.5 11.8 11.5 11.4 11.2 Z" fill="none" />
                                    </g>
                                </g>
                            ))}
                        </svg>
                        <span className="text-slate-500 dark:text-slate-400 text-xs font-medium">Building</span>
                        <span className="text-xs font-bold" style={{ color: "#f97316" }}>merriments.in</span>
                        <ArrowUpRight className="h-3 w-3 text-slate-400 group-hover:text-slate-600 transition-colors" />
                    </a>
                </section>

                {/* Latest Post Banner */}
                {latestPost && (
                    <div className="mb-16">
                        <Link
                            href={`/blog/${latestPost.slug}`}
                            className="gradient-border group flex items-center justify-between gap-4 px-6 py-5"
                        >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 min-w-0">
                                <span className="shrink-0 text-xs font-black uppercase tracking-[0.3em] text-primary">
                                    Newest Post
                                </span>
                                <span className="hidden sm:block w-px h-4 bg-slate-200 dark:bg-slate-700 shrink-0" />
                                <span className="text-sm font-semibold group-hover:text-primary transition-colors">
                                    {latestPost.title}
                                </span>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary transition-colors" />
                        </Link>
                    </div>
                )}

                {/* Featured Post */}
                <div className={apps.length > 0 ? "mb-6" : "mb-24"}>
                    <Link
                        href="/blog/prompt-to-video-generator"
                        className="group block border border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-primary transition-colors duration-200"
                    >
                        <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                            <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">Featured Post</span>
                        </div>
                        <div className="p-6 flex items-start justify-between gap-6">
                            <div className="min-w-0">
                                <h3 className="text-lg font-extrabold mb-2 group-hover:text-primary transition-colors leading-snug">
                                    How I Used Agentic AI to Build a Prompt-to-Video App (Using Open Source, No Costly APIs)
                                </h3>
                                <p className="text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                                    The journey of turning text into explainer videos - without relying on expensive proprietary APIs.
                                </p>
                            </div>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary transition-colors mt-1" />
                        </div>
                    </Link>
                </div>

                {/* Apps */}
                {apps.length > 0 && (
                    <div className="mb-24 space-y-6">
                        {apps.map((app) => (
                            <AppPod key={app.slug} app={app} />
                        ))}
                    </div>
                )}

                {/* Experience Section */}
                <section id="work" className="mb-32 scroll-mt-24">
                    <div className="flex items-center gap-4 mb-16">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                            01
                        </span>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Experience
                        </h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>

                    <div className="space-y-0">
                        {data.experience.map((role, i) => (
                            <div key={`${role.title}-${role.company}`}>
                                {i > 0 && (
                                    <div className="block md:hidden h-px bg-slate-200 dark:bg-slate-800 my-10" />
                                )}
                                <div className="md:mt-20">
                                    <ExperienceCard role={role} />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Projects Section */}
                <section id="projects" className="mb-32 scroll-mt-24">
                    <div className="flex items-center gap-4 mb-16">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                            02
                        </span>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Projects
                        </h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                        {data.projects.map((project) => (
                            <div
                                key={project.title}
                                className="bg-background-light dark:bg-background-dark p-8 group"
                            >
                                <h3 className="text-xl font-extrabold mb-3 group-hover:text-primary transition-colors">
                                    {project.title}
                                </h3>
                                <p className="text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-6">
                                    {project.description}
                                </p>
                                <div className="flex flex-wrap gap-2 mb-6">
                                    {project.tags.map((tag, i) => (
                                        <span
                                            key={tag}
                                            className="text-xs font-bold uppercase tracking-widest text-primary"
                                        >
                                            {tag}
                                            {i < project.tags.length - 1 &&
                                                " /"}
                                        </span>
                                    ))}
                                </div>
                                <div className="flex items-center gap-6">
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary transition-colors uppercase tracking-widest"
                                    >
                                        <SiGithub size={14} />
                                        Code
                                    </a>
                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-500 hover:text-primary transition-colors uppercase tracking-widest"
                                        >
                                            <ExternalLink className="h-3.5 w-3.5" />
                                            Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Skills Section */}
                <section className="mb-32">
                    <div className="flex items-center gap-4 mb-16">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                            03
                        </span>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Skills
                        </h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>

                    <div className="space-y-12">
                        {data.skills.map((skill) => (
                            <div
                                key={skill.category}
                                className="editorial-grid gap-8 md:gap-12 items-start"
                            >
                                <div className="pt-1">
                                    <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                                        {skill.category}
                                    </span>
                                </div>
                                <div className="editorial-line w-px bg-slate-200 dark:bg-slate-800 self-stretch"></div>
                                <p className="text-lg md:text-xl text-slate-600 dark:text-slate-400 font-light">
                                    {skill.items}
                                </p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Education Section */}
                <section className="mb-32">
                    <div className="flex items-center gap-4 mb-16">
                        <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                            04
                        </span>
                        <h2 className="text-3xl font-bold tracking-tight">
                            Education
                        </h2>
                        <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                    </div>

                    <div className="space-y-20">
                        {data.education.map((edu) => (
                            <div
                                key={`${edu.degree}-${edu.institution}`}
                                className="editorial-grid gap-8 md:gap-12 items-start relative"
                            >
                                <div className="pt-2">
                                    <span className="text-sm font-bold uppercase tracking-widest text-slate-400">
                                        {edu.period}
                                    </span>
                                </div>
                                <div className="editorial-line w-px bg-slate-200 dark:bg-slate-800 self-stretch"></div>
                                <div>
                                    <h3 className="text-2xl md:text-3xl font-extrabold mb-2">
                                        {edu.degree}
                                    </h3>
                                    <p className="text-lg md:text-xl text-primary font-medium mb-4">
                                        {edu.institution}
                                    </p>
                                    <p className="text-slate-600 dark:text-slate-400 text-base md:text-lg font-light leading-relaxed max-w-2xl">
                                        {edu.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Blog Section */}
                {posts.length > 0 && (
                    <section className="mb-32">
                        <div className="flex items-center gap-4 mb-16">
                            <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                                05
                            </span>
                            <h2 className="text-3xl font-bold tracking-tight">
                                Writing
                            </h2>
                            <div className="h-px flex-grow bg-slate-200 dark:bg-slate-800"></div>
                            <Link
                                href="/blog"
                                className="text-xs font-black uppercase tracking-widest text-slate-400 hover:text-primary transition-colors shrink-0"
                            >
                                All posts
                            </Link>
                        </div>

                        <div className="space-y-px bg-slate-200 dark:bg-slate-800 border border-slate-200 dark:border-slate-800">
                            {posts.map((post) => (
                                <Link
                                    key={post.slug}
                                    href={`/blog/${post.slug}`}
                                    className="group flex items-start justify-between gap-6 bg-background-light dark:bg-background-dark p-6"
                                >
                                    <div className="min-w-0">
                                        <h3 className="text-base font-extrabold mb-1 group-hover:text-primary transition-colors">
                                            {post.title}
                                        </h3>
                                        <p className="text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed">
                                            {post.excerpt}
                                        </p>
                                    </div>
                                    <span className="shrink-0 text-xs font-bold uppercase tracking-widest text-slate-400 pt-0.5">
                                        {new Date(post.date).toLocaleDateString("en-US", { year: "numeric", month: "short" })}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </section>
                )}

                {/* Contact CTA */}
                <section
                    id="contact"
                    className="py-24 border-t border-slate-200 dark:border-slate-800 text-center scroll-mt-24"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tighter">
                        Interested in working together?
                    </h2>
                    <div className="flex flex-wrap justify-center gap-4">
                        <a
                            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-white font-bold hover:bg-primary/90 transition-all uppercase tracking-widest text-sm"
                            href={`mailto:${data.profile.email}`}
                        >
                            Get in touch
                            <ArrowUpRight className="h-4 w-4" />
                        </a>
                    </div>
                </section>
            </main>
        </Layout>
    );
}
