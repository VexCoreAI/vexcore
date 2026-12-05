import { MotionConfig } from 'motion/react';
import { useState } from 'react';

import CodeBlock from '@/components/ui/code-block';
import FolderComponent from '@/components/ui/folder-component';

interface StackComponent {
    id: string;
    name: string;
    role: string;
    filename: string;
    language: string;
    snippet: string;
}

interface Props {
    repoUrl: string;
    components: StackComponent[];
}

export default function Welcome({ repoUrl, components }: Props) {
    const [activeId, setActiveId] = useState<string>(components[0]?.id ?? 'ssh');
    const active = components.find((item) => item.id === activeId) ?? components[0];

    return (
        <MotionConfig reducedMotion="user">
            <div className="flex min-h-svh flex-col bg-[#f3efe3] px-[clamp(1.25rem,5vw,5rem)] text-[#171915]">
                <header className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-b border-[#171915]/25 py-3">
                    <p className="m-0 text-[1.05rem] font-bold tracking-[-0.045em]">VexCoreAI</p>
                    <p className="m-0 text-sm font-semibold text-[#a5331d]">Homelab project</p>
                </header>

                <main className="flex flex-1 flex-col justify-center py-[clamp(3rem,8vh,6.5rem)]">
                    <h1 className="m-0 font-[Impact,Haettenschweiler,'Arial_Narrow_Bold','Liberation_Sans_Narrow','Nimbus_Sans_Narrow',sans-serif] text-[clamp(4rem,17vw,14rem)] leading-[0.82] font-bold tracking-[-0.055em] [font-stretch:condensed] [font-synthesis-weight:none]">
                        VexLab
                    </h1>

                    <section
                        aria-label="VexLab homelab stack and repository"
                        className="mt-[clamp(2.5rem,7vw,6rem)] ml-auto grid w-full max-w-5xl grid-cols-1 items-start gap-[clamp(2rem,6vw,5rem)] lg:grid-cols-[minmax(14rem,0.8fr)_minmax(0,1.2fr)]"
                    >
                        <div className="flex flex-col items-start gap-4">
                            <div className="flex w-full justify-start py-4">
                                <FolderComponent color="black" size="sm" />
                            </div>
                            <p className="m-0 max-w-xs text-sm leading-relaxed text-[#171915]">
                                VexLab is the VexCoreAI homelab project, built around SSH, PVE, Docker, and Hermes.
                            </p>
                        </div>

                        <div className="min-w-0">
                            <p className="m-0 text-sm font-semibold" id="stack-label">
                                Project components
                            </p>

                            <div
                                role="group"
                                aria-labelledby="stack-label"
                                className="mt-2.5 flex flex-wrap gap-2 border-y border-[#171915]/25 py-3"
                            >
                                {components.map((item) => {
                                    const selected = item.id === active?.id;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() => setActiveId(item.id)}
                                            className={
                                                selected
                                                    ? 'min-h-11 rounded-md border border-[#171915] bg-[#171915] px-4 py-2 text-sm font-bold text-[#f3efe3] transition-colors'
                                                    : 'min-h-11 rounded-md border border-[#171915]/30 bg-transparent px-4 py-2 text-sm font-bold text-[#171915] transition-colors hover:border-[#a5331d] hover:text-[#a5331d]'
                                            }
                                        >
                                            {item.name}
                                        </button>
                                    );
                                })}
                            </div>

                            {active && (
                                <div className="mt-5 space-y-4">
                                    <p className="m-0 text-base leading-snug font-medium text-[#171915]">
                                        {active.role}
                                    </p>
                                    <CodeBlock
                                        code={active.snippet}
                                        language={active.language}
                                        filename={active.filename}
                                        accent="#a5331d"
                                        mode="light"
                                        showLineNumbers
                                    />
                                </div>
                            )}

                            <div className="mt-6">
                                <a
                                    href={repoUrl}
                                    className="inline-flex min-h-12 items-center border-b-2 border-[#171915] py-2.5 text-base font-bold text-[#171915] no-underline transition-colors hover:border-[#a5331d] hover:text-[#a5331d] active:translate-y-px"
                                >
                                    View VexLab repository
                                </a>
                            </div>
                        </div>
                    </section>
                </main>

                <footer className="flex min-h-20 flex-wrap items-center justify-between gap-4 border-t border-[#171915]/25 py-3 text-sm">
                    <p className="m-0">VexCoreAI</p>
                    <a
                        href="https://rareui.com"
                        className="inline-flex min-h-11 items-center text-[#171915] underline decoration-[#171915]/35 underline-offset-4 transition-colors hover:text-[#a5331d] hover:decoration-[#a5331d]"
                    >
                        Components via Rare UI
                    </a>
                </footer>
            </div>
        </MotionConfig>
    );
}
