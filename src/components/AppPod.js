import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// A card for one app, used on the home page and the apps list.
export default function AppPod({ app }) {
    return (
        <Link
            href={`/apps/${app.slug}`}
            className="group block border border-slate-200 dark:border-slate-800 hover:border-primary dark:hover:border-primary transition-colors duration-200"
        >
            <div className="px-6 py-3 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    <span className="text-xs font-black uppercase tracking-[0.3em] text-primary">
                        {app.platform} app
                    </span>
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 text-right">
                    {app.status}
                </span>
            </div>
            <div className="p-6 flex items-start justify-between gap-6">
                <div className="min-w-0">
                    <h3 className="text-2xl font-extrabold mb-1 group-hover:text-primary transition-colors leading-snug">
                        {app.name}
                    </h3>
                    <p className="text-base font-semibold text-slate-600 dark:text-slate-300 mb-3">
                        {app.tagline}
                    </p>
                    <p className="text-sm text-slate-500 dark:text-slate-400 font-light leading-relaxed mb-4 max-w-2xl">
                        {app.summary}
                    </p>
                    <div className="flex flex-wrap gap-2">
                        {app.tags.map((tag, i) => (
                            <span key={tag} className="text-xs font-bold uppercase tracking-widest text-primary">
                                {tag}
                                {i < app.tags.length - 1 && " /"}
                            </span>
                        ))}
                    </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 group-hover:text-primary transition-colors mt-1" />
            </div>
        </Link>
    );
}
