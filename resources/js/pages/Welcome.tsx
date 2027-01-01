import { Form, Head, Link, usePage } from '@inertiajs/react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { PublicLayout } from '../layouts/PublicLayout';
import type { Product, SharedProps } from '../types';

interface WelcomeProps {
    products: Product[];
}

const projects = [
    {
        slug: 'vexview',
        name: 'VexView',
        role: 'Configuration reader',
        description:
            'Open a MikroTik RouterOS export as grouped configuration data. Parsing runs in the browser, so the export stays on the device.',
        facts: [
            ['Input', '.rsc or .txt export'],
            ['Parser', 'Runs in the browser; the export is not sent to a server'],
            ['Dashboard', 'Overview, interfaces, IP and services, firewall, VPN, QoS, system'],
            ['Tools', 'Mind map and configuration comparison'],
        ],
    },
    {
        slug: 'vexlog',
        name: 'VexLog',
        role: 'Syslog and configuration audit',
        description:
            'Receive MikroTik syslog, inspect configuration changes, and forward selected alerts to connected services.',
        facts: [
            ['Receiver', 'UDP and TCP syslog on port 5514'],
            ['Audit', 'Login sessions and old-to-new configuration diffs'],
            ['Relay', 'WAHA, Zabbix Trapper, and ASA Gateway webhook'],
        ],
    },
] as const;

export default function Welcome({ products }: WelcomeProps) {
    const { status } = usePage<SharedProps>().props;

    return (
        <PublicLayout>
            <Head title="VexCore | RouterOS tools">
                <meta
                    name="description"
                    content="VexView reads MikroTik RouterOS exports. VexLog collects syslog and audits configuration changes."
                />
            </Head>

            <section className="bg-[#132321] text-[#f4f6f2]">
                <div className="mx-auto grid max-w-7xl gap-12 px-6 py-16 sm:py-20 lg:grid-cols-12 lg:items-end lg:gap-10 lg:py-24">
                    <div className="lg:col-span-8">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#c9d8ce]">
                            Network software · MikroTik / RouterOS
                        </p>
                        <h1 className="mt-6 max-w-4xl text-[clamp(2rem,5vw,4rem)] font-semibold leading-[0.98] tracking-[-0.065em]">
                            Read RouterOS exports.
                            <span className="block text-[#f47855]">Track router changes.</span>
                        </h1>
                        <p className="mt-7 max-w-2xl text-base leading-7 text-[#d0dbd4] sm:text-lg sm:leading-8">
                            VexView reads exported configurations. VexLog receives RouterOS syslog and records
                            configuration changes.
                        </p>
                    </div>

                    <div className="border-t border-[#52645b] lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8">
                        <p className="pb-3 pt-4 text-xs font-semibold uppercase tracking-[0.14em] text-[#aebeb4] lg:pt-0">
                            Projects
                        </p>
                        <a
                            href="#vexview"
                            className="group flex min-h-16 items-center justify-between gap-4 border-t border-[#52645b] py-3 text-sm text-[#f4f6f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
                        >
                            <span>
                                <span className="block font-semibold">VexView</span>
                                <span className="mt-1 block text-xs text-[#b8c8be]">RouterOS export reader</span>
                            </span>
                            <ArrowDownRight
                                aria-hidden="true"
                                size={18}
                                className="shrink-0 text-[#f47855] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                            />
                        </a>
                        <a
                            href="#vexlog"
                            className="group flex min-h-16 items-center justify-between gap-4 border-t border-[#52645b] py-3 text-sm text-[#f4f6f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f47855]"
                        >
                            <span>
                                <span className="block font-semibold">VexLog</span>
                                <span className="mt-1 block text-xs text-[#b8c8be]">Syslog and config audit</span>
                            </span>
                            <ArrowDownRight
                                aria-hidden="true"
                                size={18}
                                className="shrink-0 text-[#f47855] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                            />
                        </a>
                    </div>
                </div>
            </section>

            <section id="projects" aria-labelledby="projects-heading" className="scroll-mt-8">
                <div className="mx-auto max-w-7xl px-6 pb-16 pt-12 sm:pb-20 sm:pt-16">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2 border-b border-[#c8d1cb] pb-4">
                        <h2
                            id="projects-heading"
                            className="text-xs font-semibold uppercase tracking-[0.16em] text-[#36514a]"
                        >
                            Projects
                        </h2>
                        <p className="text-sm text-[#53645d]">Tools for reading and operating RouterOS networks</p>
                    </div>

                    <div>
                        {projects.map((project) => {
                            const product = products.find((item) => item.slug === project.slug);

                            return (
                                <article
                                    key={project.slug}
                                    id={project.slug}
                                    aria-labelledby={`${project.slug}-heading`}
                                    className="grid gap-8 border-b border-[#c8d1cb] py-10 sm:py-12 lg:grid-cols-12 lg:gap-10"
                                >
                                    <div className="lg:col-span-5">
                                        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#bd4a2f]">
                                            {project.role}
                                        </p>
                                        <h3
                                            id={`${project.slug}-heading`}
                                            className="mt-3 text-4xl font-semibold tracking-[-0.055em] text-[#172522] sm:text-5xl"
                                        >
                                            {product?.name ?? project.name}
                                        </h3>
                                        <p className="mt-4 max-w-xl text-base leading-7 text-[#3d514a]">
                                            {product?.tagline ?? project.description}
                                        </p>
                                        <p className="mt-3 max-w-xl text-sm leading-6 text-[#586861]">
                                            {product?.description ?? project.description}
                                        </p>

                                        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                                            {product && (
                                                <Link
                                                    href={`/products/${product.slug}`}
                                                    className="inline-flex min-h-11 items-center gap-2 border-b border-[#bd4a2f] text-sm font-semibold text-[#172522] transition-colors hover:text-[#bd4a2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd4a2f]"
                                                >
                                                    Project details
                                                    <ArrowUpRight aria-hidden="true" size={15} />
                                                </Link>
                                            )}
                                            {product?.repo_url && (
                                                <a
                                                    href={product.repo_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="inline-flex min-h-11 items-center gap-2 border-b border-[#9caea5] text-sm font-medium text-[#465851] transition-colors hover:border-[#bd4a2f] hover:text-[#bd4a2f] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd4a2f]"
                                                >
                                                    Source code
                                                    <ArrowUpRight aria-hidden="true" size={15} />
                                                </a>
                                            )}
                                        </div>
                                    </div>

                                    <dl className="lg:col-span-7">
                                        {project.facts.map(([label, value]) => (
                                            <div
                                                key={label}
                                                className="grid gap-1 border-t border-[#d6ded9] py-3 sm:grid-cols-[8rem_1fr] sm:gap-6"
                                            >
                                                <dt className="text-xs font-semibold uppercase tracking-[0.08em] text-[#61726b]">
                                                    {label}
                                                </dt>
                                                <dd className="text-sm leading-6 text-[#20332e]">{value}</dd>
                                            </div>
                                        ))}
                                    </dl>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section id="contact" aria-labelledby="contact-heading" className="border-t border-[#c8d1cb] bg-[#e8eeea]">
                <div className="mx-auto grid max-w-7xl gap-10 px-6 py-14 sm:py-16 lg:grid-cols-12 lg:gap-12">
                    <div className="lg:col-span-4">
                        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#36514a]">Contact</p>
                        <h2
                            id="contact-heading"
                            className="mt-4 max-w-md text-3xl font-semibold tracking-[-0.045em] text-[#172522] sm:text-4xl"
                        >
                            What are you working on?
                        </h2>
                        <p className="mt-4 max-w-md text-sm leading-6 text-[#53645d]">
                            Send a question about VexView, VexLog, or a RouterOS setup.
                        </p>
                    </div>

                    <div className="lg:col-span-8">
                        {typeof status === 'string' && status.length > 0 && (
                            <p
                                role="status"
                                className="mb-5 border-l-2 border-[#bd4a2f] bg-white px-4 py-3 text-sm text-[#172522]"
                            >
                                {status}
                            </p>
                        )}

                        <Form action="/inquiries" method="post" resetOnSuccess className="space-y-4">
                            {({ errors, processing }) => (
                                <>
                                    <div className="grid gap-4 sm:grid-cols-2">
                                        <div>
                                            <label
                                                htmlFor="name"
                                                className="mb-1.5 block text-sm font-medium text-[#20332e]"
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
                                                className="min-h-12 w-full border border-[#b8c7be] bg-white px-3.5 text-sm text-[#172522] placeholder:text-[#64736c] focus:border-[#bd4a2f] focus:outline-2 focus:outline-offset-2 focus:outline-[#bd4a2f]"
                                            />
                                            {errors.name && (
                                                <p id="name-error" role="alert" className="mt-2 text-sm text-[#9c3423]">
                                                    {errors.name}
                                                </p>
                                            )}
                                        </div>
                                        <div>
                                            <label
                                                htmlFor="email"
                                                className="mb-1.5 block text-sm font-medium text-[#20332e]"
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
                                                className="min-h-12 w-full border border-[#b8c7be] bg-white px-3.5 text-sm text-[#172522] placeholder:text-[#64736c] focus:border-[#bd4a2f] focus:outline-2 focus:outline-offset-2 focus:outline-[#bd4a2f]"
                                            />
                                            {errors.email && (
                                                <p
                                                    id="email-error"
                                                    role="alert"
                                                    className="mt-2 text-sm text-[#9c3423]"
                                                >
                                                    {errors.email}
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="subject"
                                            className="mb-1.5 block text-sm font-medium text-[#20332e]"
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
                                            className="min-h-12 w-full border border-[#b8c7be] bg-white px-3.5 text-sm text-[#172522] placeholder:text-[#64736c] focus:border-[#bd4a2f] focus:outline-2 focus:outline-offset-2 focus:outline-[#bd4a2f]"
                                        />
                                        {errors.subject && (
                                            <p id="subject-error" role="alert" className="mt-2 text-sm text-[#9c3423]">
                                                {errors.subject}
                                            </p>
                                        )}
                                    </div>

                                    <div>
                                        <label
                                            htmlFor="message"
                                            className="mb-1.5 block text-sm font-medium text-[#20332e]"
                                        >
                                            Message
                                        </label>
                                        <textarea
                                            id="message"
                                            name="message"
                                            rows={4}
                                            required
                                            aria-invalid={Boolean(errors.message)}
                                            aria-describedby={errors.message ? 'message-error' : undefined}
                                            className="w-full resize-y border border-[#b8c7be] bg-white px-3.5 py-3 text-sm leading-6 text-[#172522] placeholder:text-[#64736c] focus:border-[#bd4a2f] focus:outline-2 focus:outline-offset-2 focus:outline-[#bd4a2f]"
                                        />
                                        {errors.message && (
                                            <p id="message-error" role="alert" className="mt-2 text-sm text-[#9c3423]">
                                                {errors.message}
                                            </p>
                                        )}
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing}
                                        className="inline-flex min-h-12 items-center justify-center bg-[#172522] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#2d433d] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#bd4a2f] disabled:cursor-not-allowed disabled:opacity-60"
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
