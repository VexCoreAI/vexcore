import { Head, Link } from '@inertiajs/react';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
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
            <Head title={`${product.name} | VexCore`} />

            <section className="mx-auto max-w-7xl px-6 py-12 sm:py-16">
                <Link
                    href="/#projects"
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#465851] transition-colors hover:text-[#bd4a2f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#bd4a2f]"
                >
                    <ArrowLeft aria-hidden="true" size={16} />
                    Back to projects
                </Link>

                <article className="mt-8 grid gap-10 border-y border-[#c8d1cb] py-8 sm:py-12 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#bd4a2f]">
                            {product.category}
                        </p>
                        <h1 className="mt-4 text-5xl font-semibold leading-[1.02] tracking-[-0.06em] text-[#172522] sm:text-7xl">
                            {product.name}
                        </h1>
                        <p className="mt-5 max-w-3xl text-xl leading-8 text-[#3d514a]">{product.tagline}</p>
                        <p className="mt-7 max-w-3xl text-base leading-7 text-[#53645d]">{product.description}</p>
                    </div>

                    <div className="flex flex-col justify-end gap-7 border-t border-[#d6ded9] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
                        {stackItems.length > 0 && (
                            <dl>
                                <dt className="text-xs font-semibold uppercase tracking-[0.12em] text-[#61726b]">
                                    Built with
                                </dt>
                                <dd className="mt-2 text-sm leading-6 text-[#20332e]">{stackItems.join(' · ')}</dd>
                            </dl>
                        )}

                        <div className="flex flex-wrap gap-x-6 gap-y-3">
                            {product.repo_url && (
                                <a
                                    href={product.repo_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center gap-2 border-b border-[#bd4a2f] text-sm font-semibold text-[#172522] transition-colors hover:text-[#bd4a2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd4a2f]"
                                >
                                    Source code
                                    <ArrowUpRight aria-hidden="true" size={15} />
                                </a>
                            )}
                            {product.demo_url && (
                                <a
                                    href={product.demo_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center gap-2 border-b border-[#9caea5] text-sm font-medium text-[#465851] transition-colors hover:border-[#bd4a2f] hover:text-[#bd4a2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd4a2f]"
                                >
                                    Open live app
                                    <ArrowUpRight aria-hidden="true" size={15} />
                                </a>
                            )}
                        </div>
                    </div>
                </article>
            </section>
        </PublicLayout>
    );
}
