import { Link, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import type { SharedProps } from '../types';

interface PublicLayoutProps {
    children: ReactNode;
}

function PrimaryLinks({ className = '' }: { className?: string }) {
    return (
        <nav aria-label="Primary navigation" className={`flex items-center gap-4 text-sm sm:gap-6 ${className}`}>
            <Link
                href="/#vexview"
                className="inline-flex min-h-11 items-center text-[#4c5265] transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
            >
                VexView
            </Link>
            <Link
                href="/#vexlog"
                className="inline-flex min-h-11 items-center text-[#4c5265] transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
            >
                VexLog
            </Link>
            <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center text-[#4c5265] transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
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
        <div className="flex min-h-screen flex-col bg-[#f7f8fb] text-[#191b2a]">
            <header className="border-b border-[#d9dce6] bg-[#f7f8fb]">
                <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-5 px-5 sm:px-8">
                    <Link
                        href="/"
                        className="inline-flex min-h-16 items-center text-base font-semibold tracking-[-0.03em] text-[#191b2a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                    >
                        VexCore
                    </Link>

                    <div className="flex items-center gap-4 sm:gap-7">
                        <PrimaryLinks />
                        {user && (
                            <Link
                                href="/dashboard"
                                className="inline-flex min-h-11 items-center border-l border-[#d9dce6] pl-4 text-sm font-medium text-[#282c3d] transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                            >
                                Portal
                            </Link>
                        )}
                    </div>
                </div>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-[#d9dce6] bg-[#f7f8fb]">
                <div className="mx-auto flex max-w-[1280px] flex-col gap-2 px-5 py-3 text-sm text-[#5d6373] sm:flex-row sm:items-center sm:justify-between sm:px-8">
                    <p>VexCore · RouterOS tools</p>
                    <a
                        href="https://github.com/VexCoreAI"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center font-medium text-[#4c5265] underline decoration-[#b8bdcb] underline-offset-4 transition-colors hover:text-[#5548e8] hover:decoration-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                    >
                        GitHub
                    </a>
                </div>
            </footer>
        </div>
    );
}
