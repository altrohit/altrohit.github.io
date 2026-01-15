import { getAllPosts } from "@/lib/blog";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { format } from "date-fns";
import { ArrowLeft, Clock, Tag } from "lucide-react";

export default function BlogListing() {
    const posts = getAllPosts();

    return (
        <main className="min-h-screen bg-void-slate font-sans text-starlight antialiased">
            <Navbar />

            <div className="max-w-4xl mx-auto px-6 pt-32 pb-32">
                <Link
                    href="/"
                    className="inline-flex items-center gap-2 text-xs font-mono text-muted-grey hover:text-terminal-green transition-colors mb-12 uppercase tracking-widest"
                >
                    <ArrowLeft className="h-3 w-3" /> Back to Home
                </Link>

                <header className="mb-20">
                    <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                        Lab <span className="text-terminal-green">Notes</span> & <br />Research <span className="text-electric-teal">Log</span>.
                    </h1>
                    <p className="text-xl text-muted-grey font-light max-w-2xl">
                        A low-friction space for documenting my research in AI, privacy, and distributed systems. From Obsidian to the web.
                    </p>
                </header>

                <div className="space-y-32">
                    {Object.entries(
                        posts.reduce((acc, post) => {
                            const cat = post.category || "Uncategorized";
                            if (!acc[cat]) acc[cat] = [];
                            acc[cat].push(post);
                            return acc;
                        }, {} as Record<string, typeof posts>)
                    ).map(([category, categoryPosts]) => (
                        <section key={category}>
                            <h2 className="text-xs font-mono text-terminal-green uppercase tracking-[0.2em] mb-12 flex items-center gap-4">
                                {category} <div className="h-[1px] flex-1 bg-white/5" />
                            </h2>

                            <div className="space-y-24">
                                {categoryPosts.map((post) => (
                                    <article key={post.slug} className="group flex flex-col gap-4">
                                        <div className="flex items-center gap-4 text-[10px] font-mono text-muted-grey uppercase tracking-widest">
                                            <span className="flex items-center gap-1">
                                                <Clock className="h-3 w-3" /> {format(new Date(post.date), "MMM d, yyyy")}
                                            </span>
                                            <div className="w-1 h-1 rounded-full bg-white/10" />
                                            <span className="flex items-center gap-2">
                                                {post.tags.map(tag => (
                                                    <span key={tag} className="flex items-center gap-1 text-starlight/50 group-hover:text-terminal-green transition-colors">
                                                        <Tag className="h-2 w-2" /> {tag}
                                                    </span>
                                                ))}
                                            </span>
                                        </div>

                                        <Link href={`/blog/${post.slug}`} className="block">
                                            <h3 className="text-3xl font-bold tracking-tight group-hover:text-terminal-green transition-colors mb-4">
                                                {post.title}
                                            </h3>
                                            <p className="text-muted-grey leading-relaxed font-light">
                                                {post.description}
                                            </p>
                                        </Link>

                                        <Link
                                            href={`/blog/${post.slug}`}
                                            className="inline-flex items-center gap-2 text-sm font-bold text-starlight mt-2 hover:translate-x-1 transition-transform"
                                        >
                                            Read Post <div className="w-4 h-[1px] bg-terminal-green" />
                                        </Link>
                                    </article>
                                ))}
                            </div>
                        </section>
                    ))}

                    {posts.length === 0 && (
                        <div className="py-20 text-center border border-white/5 rounded-3xl bg-panel-grey">
                            <p className="text-muted-grey">No posts found. Add some .md files to content/blog!</p>
                        </div>
                    )}
                </div>
            </div>
        </main>
    );
}
