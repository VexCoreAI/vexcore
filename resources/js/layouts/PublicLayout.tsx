import { Link, usePage } from '@inertiajs/react';
import { Terminal } from 'lucide-react';
import type { ReactNode } from 'react';
import type { SharedProps } from '../types';

interface PublicLayoutProps {
    children: ReactNode;
}

export function PublicLayout({ children }: PublicLayoutProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;

    return (
        <div className="min-h-screen bg-[#090b0f] text-[#eef1f4] flex flex-col">
            <header className="sticky top-0 z-40 border-b border-[#1e2633] bg-[#090b0f]">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <Link
                        href="/"
                        className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
                    >
                        <span className="flex h-8 w-8 items-center justify-center rounded-md border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                            <Terminal className="h-4 w-4" />
                        </span>
                        <span className="font-mono tracking-wider uppercase">VexCore</span>
                    </Link>

                    <nav aria-label="Primary" className="hidden items-center gap-7 text-sm text-[#8b95a5] sm:flex">
                        <Link href="/#products" className="transition-colors hover:text-white">
                            Products
                        </Link>
                        <Link href="/#changelog" className="transition-colors hover:text-white">
                            Changelog
                        </Link>
                        <Link href="/#contact" className="transition-colors hover:text-white">
                            Contact
                        </Link>
                    </nav>

                    {user && (
                        <div className="flex items-center gap-3">
                            <Link
                                href="/dashboard"
                                className="inline-flex items-center gap-2 rounded-md border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-1.5 font-mono text-xs font-medium text-cyan-300 transition-colors hover:bg-cyan-500/20"
                            >
                                Portal
                            </Link>
                        </div>
                    )}
                </div>
                <nav aria-label="Primary" className="border-t border-[#1e2633] px-6 py-2 sm:hidden">
                    <div className="mx-auto flex max-w-6xl items-center justify-between text-xs text-[#8b95a5]">
                        <Link href="/#products" className="transition-colors hover:text-white">
                            Products
                        </Link>
                        <Link href="/#changelog" className="transition-colors hover:text-white">
                            Changelog
                        </Link>
                        <Link href="/#contact" className="transition-colors hover:text-white">
                            Contact
                        </Link>
                    </div>
                </nav>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-[#1e2633] bg-[#090b0f]">
                <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 py-8 text-xs text-[#8b95a5] sm:flex-row sm:items-center">
                    <p className="font-mono">VEXCORE // AI-ASSISTED NETWORK TOOLS</p>
                    <div className="flex items-center gap-5 font-mono">
                        <a
                            href="https://github.com/VexCoreAI"
                            target="_blank"
                            rel="noreferrer"
                            className="transition-colors hover:text-cyan-300"
                        >
                            GitHub
                        </a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
