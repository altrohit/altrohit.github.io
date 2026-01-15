import { getPostBySlug, getAllPosts } from "@/lib/blog";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Navbar from "@/components/Navbar";
import { format } from "date-fns";
import Link from "next/link";
import { ArrowLeft, Clock, Tag } from "lucide-react";

interface PostPageProps {
    params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
    const posts = getAllPosts();
    return posts.map((post) => ({
        slug: post.slug,
    }));
}

export default async function PostPage({ params }: PostPageProps) {
    const { slug } = await params;
    const post = getPostBySlug(slug);

    if (!post) {
        notFound();
    }

    return (
        <main className="min-h-screen bg-void-slate font-sans text-starlight antialiased">
            <Navbar />

            <div className="max-w-3xl mx-auto px-6 pt-32 pb-32">
                <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-xs font-mono text-muted-grey hover:text-terminal-green transition-colors mb-12 uppercase tracking-widest"
                >
                    <ArrowLeft className="h-3 w-3" /> All Notes
                </Link>

                <header className="mb-16">
                    <div className="flex flex-wrap items-center gap-4 text-[10px] font-mono text-muted-grey uppercase tracking-widest mb-6">
                        <span className="px-2 py-1 bg-white/5 rounded text-terminal-green/80 border border-white/5">
                            {post.category}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-white/10" />
                        <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3 text-terminal-green" /> {format(new Date(post.date), "MMM d, yyyy")}
                        </span>
                        <div className="w-1 h-1 rounded-full bg-white/10" />
                        <span className="flex items-center gap-2">
                            {post.tags.map(tag => (
                                <span key={tag} className="flex items-center gap-1">
                                    <Tag className="h-2 w-2 text-electric-teal" /> {tag}
                                </span>
                            ))}
                        </span>
                    </div>

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-8">
                        {post.title}
                    </h1>

                    {post.description && (
                        <p className="text-xl text-muted-grey font-light italic border-l-2 border-terminal-green pl-6">
                            {post.description}
                        </p>
                    )}
                </header>

                <div className="prose prose-invert prose-starlight max-w-none 
          prose-headings:font-bold prose-headings:tracking-tight
          prose-h1:text-4xl prose-h2:text-3xl prose-h3:text-2xl
          prose-p:text-lg prose-p:leading-relaxed prose-p:text-muted-grey prose-p:font-light
          prose-strong:text-starlight prose-strong:font-bold
          prose-code:text-terminal-green prose-code:font-mono prose-code:text-sm
          prose-pre:bg-panel-grey prose-pre:border prose-pre:border-white/5 prose-pre:rounded-2xl
          prose-li:text-muted-grey prose-li:font-light
          prose-a:text-terminal-green prose-a:no-underline hover:prose-a:underline
        ">
                    <ReactMarkdown remarkPlugins={[remarkGfm]}>
                        {post.content}
                    </ReactMarkdown>
                </div>

                <footer className="mt-32 pt-16 border-t border-white/5 text-center">
                    <h4 className="text-lg font-bold mb-4">Thoughts on this?</h4>
                    <p className="text-muted-grey mb-8 font-light">
                        I'm always open to discussing research and new perspectives.
                        Feel free to reach out via email.
                    </p>
                    <a
                        href="mailto:contact@rohit.dev"
                        className="inline-flex items-center gap-2 px-6 py-3 bg-panel-grey border border-white/5 rounded-xl hover:bg-white/5 transition-colors font-mono text-xs uppercase tracking-widest"
                    >
                        contact@rohit.dev
                    </a>
                </footer>
            </div>
        </main>
    );
}
