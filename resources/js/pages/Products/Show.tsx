import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ExternalLink, GitBranch } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';
import type { Product } from '../../types';

interface ProductShowProps {
    product: Product;
}

export default function ProductShow({ product }: ProductShowProps) {
    const stackItems = product.stack
        ? product.stack
              .split(',')
              .map((item) => item.trim())
              .filter(Boolean)
        : [];

    return (
        <PublicLayout>
            <Head title={`${product.name} — VexCoreAI`} />

            <section className="mx-auto max-w-4xl px-6 py-16">
                <Link
                    href="/#products"
                    className="inline-flex items-center gap-2 font-mono text-xs text-[#8b95a5] transition-colors hover:text-cyan-300"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Products
                </Link>

                <div className="mt-8 rounded-xl border border-[#1e2633] bg-[#0f131a] p-8">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="rounded border border-[#1e2633] bg-[#090b0f] px-2.5 py-1 font-mono text-xs uppercase tracking-wider text-[#8b95a5]">
                            {product.category}
                        </span>
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs uppercase text-emerald-400">
                            <span className="h-2 w-2 rounded-full bg-emerald-400" />
                            {product.status}
                        </span>
                    </div>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">{product.name}</h1>
                    <p className="mt-2 text-lg text-cyan-300/90">{product.tagline}</p>

                    <p className="mt-6 text-base leading-relaxed text-[#8b95a5]">{product.description}</p>

                    {stackItems.length > 0 && (
                        <div className="mt-8 border-t border-[#1e2633] pt-6">
                            <p className="font-mono text-xs uppercase tracking-wider text-[#8b95a5]">Tech Stack</p>
                            <div className="mt-3 flex flex-wrap gap-2">
                                {stackItems.map((tech) => (
                                    <span
                                        key={tech}
                                        className="rounded-md border border-[#1e2633] bg-[#090b0f] px-3 py-1 font-mono text-xs text-[#eef1f4]"
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#1e2633] pt-6">
                        {product.repo_url && (
                            <a
                                href={product.repo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-md bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#090b0f] transition-colors hover:bg-cyan-300"
                            >
                                <GitBranch className="h-4 w-4" />
                                View Repository
                            </a>
                        )}
                        {product.demo_url && product.demo_url !== `https://vexcore.ai.id/products/${product.slug}` && (
                            <a
                                href={product.demo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center gap-2 rounded-md border border-[#1e2633] bg-[#090b0f] px-4 py-2 text-sm font-medium text-[#eef1f4] transition-colors hover:border-cyan-500/40"
                            >
                                Open Live App
                                <ExternalLink className="h-4 w-4" />
                            </a>
                        )}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
