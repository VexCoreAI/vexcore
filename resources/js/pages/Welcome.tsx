import { Form, Head, Link, usePage } from '@inertiajs/react';
import { VexViewTopology } from '@/components/ui/vexview-topology';
import { PublicLayout } from '../layouts/PublicLayout';
import type { Post, Product, SharedProps } from '../types';

interface WelcomeProps {
    products: Product[];
    posts: Post[];
}

export default function Welcome({ products, posts }: WelcomeProps) {
    const { status } = usePage<SharedProps>().props;
    const vexview = products.find((product) => product.slug === 'vexview') ?? null;

    return (
        <PublicLayout>
            <Head title="VexView | RouterOS network topology">
                <meta
                    name="description"
                    content="VexView maps MikroTik and RouterOS neighbor and interface data into a network topology you can inspect."
                />
            </Head>

            <section className="border-b border-[#d3ccbc]">
                <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-14 sm:py-20 lg:grid-cols-12 lg:gap-10 lg:py-24">
                    <div className="lg:col-span-6">
                        <h1 className="font-serif text-[clamp(3.1rem,5vw,4.25rem)] leading-[0.98] tracking-[-0.045em] text-[#171915]">
                            <span className="block">See how your</span>
                            <span className="block">MikroTik network</span>
                            <span className="block text-[#a5331d]">connects.</span>
                        </h1>

                        <p className="mt-7 max-w-xl text-base leading-7 text-[#4f544e] sm:text-lg sm:leading-8">
                            VexView maps RouterOS neighbor discovery and interface data into a topology you can inspect.
                        </p>

                        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                            <Link
                                href="#products"
                                className="inline-flex min-h-11 items-center justify-center bg-[#a5331d] px-5 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#812716] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d]"
                            >
                                See what VexView maps
                            </Link>
                            {vexview?.repo_url && (
                                <a
                                    href={vexview.repo_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center text-sm font-medium text-[#171915] underline decoration-[#a5331d]/50 underline-offset-4 transition-colors hover:text-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d]"
                                >
                                    View source
                                </a>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-6">
                        <VexViewTopology />
                    </div>
                </div>
            </section>

            <section id="products" className="scroll-mt-20 border-b border-[#d3ccbc] bg-[#ebe6d9]">
                <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
                    <div className="lg:col-span-5">
                        <p className="font-mono text-xs text-[#a5331d]">01 / VexView</p>
                        <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-[-0.035em] text-[#171915] sm:text-5xl">
                            Follow the path from neighbor to device.
                        </h2>
                        <p className="mt-5 max-w-lg text-sm leading-7 text-[#4f544e] sm:text-base">
                            Keep discovered devices, their connections, and interface details in one readable view for
                            MikroTik and RouterOS networks.
                        </p>

                        {vexview ? (
                            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                                <Link
                                    href={`/products/${vexview.slug}`}
                                    className="inline-flex min-h-11 items-center border-b border-[#a5331d] text-sm font-semibold text-[#171915] transition-colors hover:text-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d]"
                                >
                                    Product details
                                </Link>
                                {vexview.repo_url && (
                                    <a
                                        href={vexview.repo_url}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="inline-flex min-h-11 items-center border-b border-[#a9a293] text-sm font-medium text-[#4f544e] transition-colors hover:border-[#a5331d] hover:text-[#a5331d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d]"
                                    >
                                        Source repository
                                    </a>
                                )}
                            </div>
                        ) : (
                            <p className="mt-7 border-l-2 border-[#a5331d] pl-4 text-sm leading-6 text-[#4f544e]">
                                VexView is not in the product catalog yet. The team can add it from the operator portal.
                            </p>
                        )}
                    </div>

                    <dl className="border-t border-[#c9c2b4] lg:col-span-7">
                        <div className="grid gap-2 border-b border-[#c9c2b4] py-5 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:gap-6">
                            <dt className="text-sm font-semibold text-[#171915]">Discovery</dt>
                            <dd className="text-sm leading-6 text-[#4f544e]">
                                Neighbor relationships from MNDP and LLDP.
                            </dd>
                        </div>
                        <div className="grid gap-2 border-b border-[#c9c2b4] py-5 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:gap-6">
                            <dt className="text-sm font-semibold text-[#171915]">Interfaces</dt>
                            <dd className="text-sm leading-6 text-[#4f544e]">
                                Port and interface telemetry alongside each device.
                            </dd>
                        </div>
                        <div className="grid gap-2 border-b border-[#c9c2b4] py-5 sm:grid-cols-[minmax(8rem,0.7fr)_1.3fr] sm:gap-6">
                            <dt className="text-sm font-semibold text-[#171915]">Inventory</dt>
                            <dd className="text-sm leading-6 text-[#4f544e]">
                                A RouterOS device map that stays connected to the topology.
                            </dd>
                        </div>
                    </dl>
                </div>
            </section>

            <section id="changelog" className="scroll-mt-20 border-b border-[#d3ccbc]">
                <div className="mx-auto grid max-w-6xl gap-8 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
                    <div className="lg:col-span-4">
                        <p className="font-mono text-xs text-[#a5331d]">02 / Release notes</p>
                        <h2 className="mt-4 font-serif text-4xl leading-tight tracking-[-0.035em] text-[#171915] sm:text-5xl">
                            What changed.
                        </h2>
                    </div>

                    <div className="lg:col-span-8">
                        {posts.length === 0 ? (
                            <p className="border-t border-[#c9c2b4] py-5 text-sm leading-6 text-[#4f544e]">
                                No release notes have been published yet.
                            </p>
                        ) : (
                            posts.map((post) => (
                                <article
                                    key={post.id}
                                    className="grid gap-3 border-t border-[#c9c2b4] py-5 sm:grid-cols-[8rem_1fr] sm:gap-6"
                                >
                                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs text-[#5d625c]">
                                        {post.published_at && <time>{post.published_at.slice(0, 10)}</time>}
                                        <span className="text-[#a5331d]">{post.tag}</span>
                                    </div>
                                    <div>
                                        <h3 className="text-base font-semibold leading-6 text-[#171915]">
                                            {post.title}
                                        </h3>
                                        <p className="mt-1 text-sm leading-6 text-[#4f544e]">{post.summary}</p>
                                    </div>
                                </article>
                            ))
                        )}
                    </div>
                </div>
            </section>

            <section id="contact" className="scroll-mt-20 bg-[#ebe6d9]">
                <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:gap-12 lg:py-24">
                    <div className="lg:col-span-5">
                        <p className="font-mono text-xs text-[#a5331d]">03 / Contact</p>
                        <h2 className="mt-4 max-w-md font-serif text-4xl leading-tight tracking-[-0.035em] text-[#171915] sm:text-5xl">
                            Talk through a RouterOS setup.
                        </h2>
                        <p className="mt-5 max-w-md text-sm leading-7 text-[#4f544e] sm:text-base">
                            Questions about VexView or mapping a MikroTik network? Send a note with the setup you are
                            working on.
                        </p>
                    </div>

                    <div className="lg:col-span-7">
                        {typeof status === 'string' && status.length > 0 && (
                            <p
                                role="status"
                                className="mb-6 border-l-2 border-[#a5331d] bg-[#f3efe3] px-4 py-3 text-sm text-[#171915]"
                            >
                                {status}
                            </p>
                        )}

                        <Form action="/inquiries" method="post" resetOnSuccess className="space-y-5">
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-5 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="mb-2 block text-sm font-medium text-[#171915]"
                                            >
                                                Name
                                            </label>
                                            <input
                                                id="name"
                                                name="name"
                                                type="text"
                                                required
                                                autoComplete="name"
                                                aria-invalid={Boolean(errors.name)}
                                                aria-describedby={errors.name ? 'name-error' : undefined}
                                                placeholder="Your name"
                                                className="min-h-12 w-full border border-[#a9a293] bg-[#f7f4eb] px-3.5 text-sm text-[#171915] placeholder:text-[#62665f] focus:border-[#a5331d] focus:outline-2 focus:outline-offset-2 focus:outline-[#a5331d]"
                                            />
                                            {errors.name && (
                                                <p id="name-error" role="alert" className="mt-2 text-sm text-[#812716]">
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="mb-2 block text-sm font-medium text-[#171915]"
                                            >
                                                Email
                                            </label>
                                            <input
                                                id="email"
                                                name="email"
                                                type="email"
                                                required
                                                autoComplete="email"
                                                aria-invalid={Boolean(errors.email)}
                                                aria-describedby={errors.email ? 'email-error' : undefined}
                                                placeholder="you@example.com"
                                                className="min-h-12 w-full border border-[#a9a293] bg-[#f7f4eb] px-3.5 text-sm text-[#171915] placeholder:text-[#62665f] focus:border-[#a5331d] focus:outline-2 focus:outline-offset-2 focus:outline-[#a5331d]"
                                            />
                                            {errors.email && (
                                                <p
                                                    id="email-error"
                                                    role="alert"
                                                    className="mt-2 text-sm text-[#812716]"
                                                >
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="subject"
                                            className="mb-2 block text-sm font-medium text-[#171915]"
                                        >
                                            Subject
                                        </label>
                                        <input
                                            id="subject"
                                            name="subject"
                                            type="text"
                                            required
                                            aria-invalid={Boolean(errors.subject)}
                                            aria-describedby={errors.subject ? 'subject-error' : undefined}
                                            placeholder="VexView, deployment, or network mapping"
                                            className="min-h-12 w-full border border-[#a9a293] bg-[#f7f4eb] px-3.5 text-sm text-[#171915] placeholder:text-[#62665f] focus:border-[#a5331d] focus:outline-2 focus:outline-offset-2 focus:outline-[#a5331d]"
                                        />
                                        {errors.subject && (
                                            <p id="subject-error" role="alert" className="mt-2 text-sm text-[#812716]">
                                                {errors.subject}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="mb-2 block text-sm font-medium text-[#171915]"
                                        >
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={5}
                                            required
                                            aria-invalid={Boolean(errors.message)}
                                            aria-describedby={errors.message ? 'message-error' : undefined}
                                            placeholder="What are you trying to map?"
                                            className="w-full resize-y border border-[#a9a293] bg-[#f7f4eb] px-3.5 py-3 text-sm leading-6 text-[#171915] placeholder:text-[#62665f] focus:border-[#a5331d] focus:outline-2 focus:outline-offset-2 focus:outline-[#a5331d]"
                                        />
                                        {errors.message && (
                                            <p id="message-error" role="alert" className="mt-2 text-sm text-[#812716]">
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex min-h-12 items-center justify-center bg-[#171915] px-5 text-sm font-semibold text-[#fffaf0] transition-colors hover:bg-[#343831] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#a5331d] disabled:cursor-not-allowed disabled:opacity-60"
                                    >
                                        {processing ? 'Sending…' : 'Send message'}
                                    </button>
                                </>
                            )}
                        </Form>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
