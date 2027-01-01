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
            <Head title={`${product.name} | VexCore`} />

            <section className="mx-auto max-w-[1280px] px-5 py-10 sm:px-8 sm:py-14">
                <Link
                    href="/"
                    className="inline-flex min-h-11 items-center text-sm font-medium text-[#4c5265] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                >
                    Back
                </Link>

                <article className="mt-8 border-t border-[#d9dce6] pt-8">
                    <p className="text-sm text-[#5d6373]">{product.category}</p>
                    <h1 className="mt-3 text-4xl font-semibold leading-tight tracking-[-0.04em] text-[#191b2a] sm:text-5xl">
                        {product.name}
                    </h1>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-[#4c5265]">{product.tagline}</p>
                    <p className="mt-6 max-w-2xl text-sm leading-7 text-[#4c5265]">{product.description}</p>

                    {stackItems.length > 0 && (
                        <p className="mt-6 text-sm text-[#5d6373]">
                            <span className="font-medium text-[#282c3d]">Built with:</span> {stackItems.join(', ')}
                        </p>
                    )}

                    <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {product.repo_url && (
                            <a
                                href={product.repo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-11 items-center font-medium text-[#29254f] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                            >
                                Source code
                            </a>
                        )}
                        {product.demo_url && (
                            <a
                                href={product.demo_url}
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex min-h-11 items-center font-medium text-[#5548e8] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#3f36c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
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
