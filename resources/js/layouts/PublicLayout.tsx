import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import type { SharedProps } from '../types';

interface PublicLayoutProps {
    children: ReactNode;
}

function PrimaryLinks({ className = '' }: { className?: string }) {
    return (
        <nav aria-label="Primary" className={className}>
            <Link
                href="/#products"
                className="inline-flex min-h-11 items-center transition-colors hover:text-[#a5331d]"
            >
                VexView
            </Link>
            <Link
                href="/#changelog"
                className="inline-flex min-h-11 items-center transition-colors hover:text-[#a5331d]"
            >
                Notes
            </Link>
            <Link href="/#contact" className="inline-flex min-h-11 items-center transition-colors hover:text-[#a5331d]">
                Contact
            </Link>
        </nav>
    );
}

export function PublicLayout({ children }: PublicLayoutProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;

    return (
        <div className="flex min-h-screen flex-col bg-[#f3efe3] text-[#171915]">
            <header className="border-b border-[#d3ccbc] bg-[#f3efe3]">
                <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-3">
                    <Link
                        href="/"
                        className="inline-flex min-h-11 items-center font-semibold tracking-[0.08em] text-[#171915] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5331d]"
                    >
                        VEXCORE
                    </Link>

                    <PrimaryLinks className="hidden items-center gap-7 text-sm text-[#4f544e] sm:flex" />

                    {user && (
                        <Link
                            href="/dashboard"
                            className="inline-flex min-h-11 items-center border-l border-[#c9c2b4] pl-5 text-sm font-medium text-[#171915] transition-colors hover:text-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5331d]"
                        >
                            Portal
                        </Link>
                    )}
                </div>

                <PrimaryLinks className="mx-auto flex max-w-6xl items-center justify-between border-t border-[#d3ccbc] px-6 text-xs text-[#4f544e] sm:hidden" />
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-[#d3ccbc] bg-[#f3efe3]">
                <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-[#4f544e] sm:flex-row sm:items-center sm:justify-between">
                    <p>VexCoreAI · Tools for RouterOS networks</p>
                    <a
                        href="https://github.com/VexCoreAI"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center font-medium text-[#171915] underline decoration-[#a9a293] underline-offset-4 transition-colors hover:text-[#a5331d] hover:decoration-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5331d]"
                    >
                        GitHub
                    </a>
                </div>
            </footer>
        </div>
    );
}
