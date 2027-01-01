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
                href="/#projects"
                className="inline-flex min-h-11 items-center text-[#d5e0d9] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
            >
                Projects
            </Link>
            <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center text-[#d5e0d9] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
            >
                Contact
            </Link>
        </nav>
    );
}

export function PublicLayout({ children }: PublicLayoutProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user ?? null;

    return (
        <div className="flex min-h-screen flex-col bg-[#f4f6f2] text-[#172522]">
            <header className="bg-[#132321] text-white">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 border-b border-[#52645b] px-6">
                    <Link
                        href="/"
                        className="inline-flex min-h-16 flex-col justify-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
                    >
                        <span className="text-sm font-bold tracking-[0.12em]">VEXCORE</span>
                        <span className="mt-0.5 text-xs text-[#b8c8be]">RouterOS software</span>
                    </Link>

                    <div className="flex items-center gap-5 sm:gap-7">
                        <PrimaryLinks className="flex items-center gap-4 text-sm sm:gap-7" />
                        {user && (
                            <Link
                                href="/dashboard"
                                className="inline-flex min-h-11 items-center border-l border-[#52645b] pl-5 text-sm font-medium text-white transition-colors hover:text-[#f47855] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
                            >
                                Portal
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="bg-[#132321] text-[#d5e0d9]">
                <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5 text-sm sm:flex-row sm:items-center sm:justify-between">
                    <p>VexCoreAI · Software for MikroTik / RouterOS</p>
                    <a
                        href="https://github.com/VexCoreAI"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center font-medium text-white underline decoration-[#879b8f] underline-offset-4 transition-colors hover:text-[#f47855] hover:decoration-[#f47855] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
                    >
                        GitHub
                    </a>
                </div>
            </footer>
        </div>
    );
}
