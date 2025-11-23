import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 border-b border-panel-grey bg-void-slate/80 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <div className="font-mono text-electric-teal font-bold text-lg">
                    &lt;RohitGupta /&gt;
                </div>
                <div className="flex items-center gap-8 font-mono text-sm text-muted-grey">
                    <Link href="#about" className="hover:text-starlight transition-colors">
                        ~/about
                    </Link>
                    <Link href="#research" className="hover:text-starlight transition-colors">
                        ~/research
                    </Link>
                    <Link href="#projects" className="hover:text-starlight transition-colors">
                        ~/projects
                    </Link>
                    <Link href="#contact" className="hover:text-starlight transition-colors">
                        ~/contact
                    </Link>
                </div>
            </div>
        </nav>
    );
}
