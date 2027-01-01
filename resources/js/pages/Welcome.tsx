import { Form, Head, Link, usePage } from '@inertiajs/react';
import { PublicLayout } from '../layouts/PublicLayout';
import type { Product, SharedProps } from '../types';
import vexviewScreenshot from '../../images/vexview-demo-dashboard.png';

interface WelcomeProps {
    products: Product[];
}

export default function Welcome({ products }: WelcomeProps) {
    const { status } = usePage<SharedProps>().props;
    const vexview = products.find((product) => product.slug === 'vexview');
    const vexlog = products.find((product) => product.slug === 'vexlog');

    return (
        <PublicLayout>
            <Head title="VexCore">
                <meta
                    name="description"
                    content="VexView reads RouterOS export files in the browser. VexLog receives syslog and records configuration changes."
                />
            </Head>

            <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
                <section id="vexview" className="py-8 sm:py-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                        <h1 className="text-2xl font-semibold tracking-[-0.03em] text-[#191b2a] sm:text-3xl">
                            {vexview?.name ?? 'VexView'}
                        </h1>
                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                            {vexview?.demo_url && (
                                <a
                                    href={vexview.demo_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center font-medium text-[#5548e8] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#3f36c9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                                >
                                    Open app
                                </a>
                            )}
                            <Link
                                href={`/products/${vexview?.slug ?? 'vexview'}`}
                                className="inline-flex min-h-11 items-center font-medium text-[#4c5265] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                            >
                                Details
                            </Link>
                            {vexview?.repo_url && (
                                <a
                                    href={vexview.repo_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center font-medium text-[#4c5265] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                                >
                                    Source
                                </a>
                            )}
                        </div>
                    </div>

                    <a
                        href={vexview?.demo_url ?? '/products/vexview'}
                        target={vexview?.demo_url ? '_blank' : undefined}
                        rel={vexview?.demo_url ? 'noreferrer' : undefined}
                        className="mt-5 block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5548e8]"
                        aria-label="Open VexView"
                    >
                        <img
                            src={vexviewScreenshot}
                            alt="VexView dashboard showing a demo RouterOS export with interface summary and configuration analysis."
                            width={1280}
                            height={800}
                            className="block h-auto w-full rounded-lg border border-[#d9dce6] bg-white"
                            decoding="async"
                        />
                    </a>
                </section>

                <section id="vexlog" className="border-t border-[#d9dce6] py-8 sm:py-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2">
                        <h2 className="text-2xl font-semibold tracking-[-0.03em] text-[#191b2a] sm:text-3xl">
                            {vexlog?.name ?? 'VexLog'}
                        </h2>
                        <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
                            <Link
                                href={`/products/${vexlog?.slug ?? 'vexlog'}`}
                                className="inline-flex min-h-11 items-center font-medium text-[#4c5265] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                            >
                                Details
                            </Link>
                            {vexlog?.repo_url && (
                                <a
                                    href={vexlog.repo_url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-11 items-center font-medium text-[#4c5265] underline decoration-[#c7c3f5] underline-offset-4 transition-colors hover:text-[#5548e8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8]"
                                >
                                    Source
                                </a>
                            )}
                        </div>
                    </div>
                    <p className="mt-3 max-w-2xl text-sm leading-6 text-[#4c5265]">
                        {vexlog?.tagline ?? 'MikroTik syslog receiver and configuration audit trail.'}
                    </p>
                </section>

                <section id="contact" className="border-t border-[#d9dce6] py-8 sm:py-10">
                    <h2 className="text-lg font-semibold tracking-[-0.02em] text-[#191b2a]">Contact</h2>

                    {typeof status === 'string' && status.length > 0 && (
                        <p role="status" className="mt-4 max-w-2xl text-sm text-[#191b2a]">
                            {status}
                        </p>
                    )}

                    <Form action="/inquiries" method="post" resetOnSuccess className="mt-4 max-w-2xl space-y-4">
                        {({ errors, processing }) => (
                            <>
                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label htmlFor="name" className="mb-1 block text-sm font-medium text-[#282c3d]">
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
                                            className="min-h-11 w-full rounded-md border border-[#85899a] bg-white px-3 text-sm text-[#191b2a] focus-visible:border-[#5548e8]"
                                        />
                                        {errors.name && (
                                            <p id="name-error" role="alert" className="mt-1 text-sm text-[#a33232]">
                                                {errors.name}
                                            </p>
                                        )}
                                    </div>
                                    <div>
                                        <label
                                            htmlFor="email"
                                            className="mb-1 block text-sm font-medium text-[#282c3d]"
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
                                            className="min-h-11 w-full rounded-md border border-[#85899a] bg-white px-3 text-sm text-[#191b2a] focus-visible:border-[#5548e8]"
                                        />
                                        {errors.email && (
                                            <p id="email-error" role="alert" className="mt-1 text-sm text-[#a33232]">
                                                {errors.email}
                                            </p>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label htmlFor="subject" className="mb-1 block text-sm font-medium text-[#282c3d]">
                                        Subject
                                    </label>
                                    <input
                                        id="subject"
                                        name="subject"
                                        type="text"
                                        required
                                        aria-invalid={Boolean(errors.subject)}
                                        aria-describedby={errors.subject ? 'subject-error' : undefined}
                                        className="min-h-11 w-full rounded-md border border-[#85899a] bg-white px-3 text-sm text-[#191b2a] focus-visible:border-[#5548e8]"
                                    />
                                    {errors.subject && (
                                        <p id="subject-error" role="alert" className="mt-1 text-sm text-[#a33232]">
                                            {errors.subject}
                                        </p>
                                    )}
                                </div>

                                <div>
                                    <label htmlFor="message" className="mb-1 block text-sm font-medium text-[#282c3d]">
                                        Message
                                    </label>
                                    <textarea
                                        id="message"
                                        name="message"
                                        rows={4}
                                        required
                                        aria-invalid={Boolean(errors.message)}
                                        aria-describedby={errors.message ? 'message-error' : undefined}
                                        className="w-full resize-y rounded-md border border-[#85899a] bg-white px-3 py-2.5 text-sm leading-6 text-[#191b2a] focus-visible:border-[#5548e8]"
                                    />
                                    {errors.message && (
                                        <p id="message-error" role="alert" className="mt-1 text-sm text-[#a33232]">
                                            {errors.message}
                                        </p>
                                    )}
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex min-h-11 items-center justify-center rounded-md bg-[#25253f] px-5 text-sm font-medium text-white transition-colors hover:bg-[#39375d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5548e8] disabled:cursor-not-allowed disabled:opacity-60"
                                >
                                    {processing ? 'Sending…' : 'Send message'}
                                </button>
                            </>
                        )}
                    </Form>
                </section>
            </div>
        </PublicLayout>
    );
}
