import { Head, Link } from '@inertiajs/react';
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
            <Head title={`${product.name} | VexCoreAI`} />

            <section className="mx-auto max-w-5xl px-6 py-12 sm:py-16">
                <Link
                    href="/#products"
                    className="inline-flex min-h-11 items-center text-sm text-[#4f544e] underline decoration-[#a9a293] underline-offset-4 transition-colors hover:text-[#a5331d] hover:decoration-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#a5331d]"
                >
                    Back to VexView
                </Link>

                <article className="mt-8 border-y border-[#c9c2b4] py-8 sm:py-12">
                    <div className="flex flex-wrap items-baseline justify-between gap-3">
                        <p className="font-mono text-xs text-[#a5331d]">{product.category}</p>
                        <p className="text-sm text-[#4f544e]">{product.status}</p>
                    </div>

                    <h1 className="mt-5 font-serif text-5xl leading-tight tracking-[-0.04em] text-[#171915] sm:text-7xl">
                        {product.name}
                    </h1>
                    <p className="mt-4 max-w-3xl text-xl leading-8 text-[#4f544e]">{product.tagline}</p>

                    <p className="mt-8 max-w-3xl text-base leading-7 text-[#4f544e]">{product.description}</p>

                    {stackItems.length > 0 && (
                        <dl className="mt-9 grid gap-2 border-t border-[#c9c2b4] pt-5 sm:grid-cols-[8rem_1fr] sm:gap-6">
                            <dt className="text-sm font-semibold text-[#171915]">Built with</dt>
                            <dd className="text-sm leading-6 text-[#4f544e]">{stackItems.join(' · ')}</dd>
                        </dl>
                    )}

                    <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[#c9c2b4] pt-5">
                        {product.repo_url && (
                            <a
                                href={product.repo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-11 items-center border-b border-[#a5331d] text-sm font-semibold text-[#171915] transition-colors hover:text-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d]"
                            >
                                Source repository
                            </a>
                        )}
                        {product.demo_url && product.demo_url !== `https://vexcore.ai.id/products/${product.slug}` && (
                            <a
                                href={product.demo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-11 items-center border-b border-[#a9a293] text-sm font-medium text-[#4f544e] transition-colors hover:border-[#a5331d] hover:text-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d]"
                            >
                                Open live app
                            </a>
                        )}
                    </div>
                </article>
            </section>
        </PublicLayout>
    );
}
