import { Form, Head, Link, usePage } from '@inertiajs/react';
import { ArrowRight, CheckCircle2, ExternalLink, Network, Send, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { CodeBlock } from '@/components/ui/code-block';
import { Folder } from '@/components/ui/folder-component';
import { GlassShimmerButton } from '@/components/ui/glass-shimmer-button';
import { ParticleCard } from '@/components/ui/particle-card';
import { WordReveal } from '@/components/ui/word-reveal';
import { PublicLayout } from '../layouts/PublicLayout';
import type { Post, Product, SharedProps } from '../types';

interface WelcomeProps {
    products: Product[];
    posts: Post[];
}

const VEXVIEW_SNIPPET = `import { discoverTopology } from '@vexcore/vexview';

const mesh = await discoverTopology({
  gateway: '192.168.110.1',
  protocol: 'routeros-api',
  neighbors: ['MNDP', 'LLDP'],
});

console.log(\`Active links: \${mesh.edges.length}\`);`;

export default function Welcome({ products, posts }: WelcomeProps) {
    const { status } = usePage<SharedProps>().props;
    const shouldReduceMotion = useReducedMotion();
    const vexview = products[0] ?? null;

    return (
        <PublicLayout>
            <Head title="VexCoreAI — VexView & Self-Hosted Infrastructure" />

            {/* Hero */}
            <section className="border-b border-[#1e2633]">
                <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 lg:grid-cols-12 lg:items-center lg:py-28">
                    <div className="lg:col-span-7">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                            <WordReveal text="Network topology and infrastructure, engineered in the open." />
                        </h1>

                        <motion.p
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            className="mt-6 max-w-2xl text-base leading-relaxed text-[#8b95a5] sm:text-lg"
                        >
                            VexCoreAI builds self-hosted observability and RouterOS topology tooling—anchored by{' '}
                            <span className="font-medium text-cyan-300">VexView</span> and backed by Rust services,
                            Proxmox VE, and Cloudflare Tunnel.
                        </motion.p>

                        <motion.div
                            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: 0.3 }}
                            className="mt-9 flex flex-wrap items-center gap-4"
                        >
                            <a href="#products">
                                <GlassShimmerButton type="button" variant="primary">
                                    <span>Explore VexView</span>
                                </GlassShimmerButton>
                            </a>
                            <a href="#contact">
                                <GlassShimmerButton type="button" variant="glass">
                                    <span>Contact Engineering</span>
                                </GlassShimmerButton>
                            </a>
                        </motion.div>
                    </div>

                    <div className="lg:col-span-5">
                        <ParticleCard className="p-6">
                            <div className="flex items-center justify-between border-b border-[#1e2633] pb-3 font-mono text-xs text-[#8b95a5]">
                                <span>VexView Workspace</span>
                                <span className="text-emerald-400">Active</span>
                            </div>

                            <div className="my-4 flex items-center justify-center py-2">
                                <Folder color="blue" size="sm" aria-label="VexView module bundle" />
                            </div>

                            <div className="flex items-center justify-between rounded-lg border border-[#1e2633] bg-[#090b0f] px-4 py-2.5 font-mono text-xs text-[#8b95a5]">
                                <span>RouterOS · MNDP · LLDP</span>
                                <span className="text-cyan-400">Click folder</span>
                            </div>
                        </ParticleCard>
                    </div>
                </div>
            </section>

            {/* Flagship Product Showcase (VexView only) */}
            <section id="products" className="border-b border-[#1e2633] py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                        <div>
                            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                                Featured Release: VexView
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-[#8b95a5]">
                                Our first public product for real-time MikroTik and RouterOS network topology mapping.
                            </p>
                        </div>
                    </div>

                    {vexview ? (
                        <div className="mt-10 grid gap-6 lg:grid-cols-12 lg:items-stretch">
                            <ParticleCard className="flex flex-col justify-between p-7 lg:col-span-6">
                                <div>
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="inline-flex items-center gap-1.5 rounded border border-[#1e2633] bg-[#090b0f] px-2.5 py-1 font-mono text-xs text-[#8b95a5]">
                                            <Network className="h-3.5 w-3.5 text-cyan-400" />
                                            {vexview.category}
                                        </span>
                                        <span className="font-mono text-xs uppercase text-emerald-400">
                                            {vexview.status}
                                        </span>
                                    </div>

                                    <h3 className="mt-5 text-3xl font-bold tracking-tight text-white">
                                        {vexview.name}
                                    </h3>
                                    <p className="mt-2 text-base font-medium text-cyan-200/90">{vexview.tagline}</p>
                                    <p className="mt-4 text-sm leading-relaxed text-[#8b95a5]">
                                        {vexview.description}
                                    </p>

                                    {vexview.stack && (
                                        <div className="mt-6 flex flex-wrap gap-2">
                                            {vexview.stack
                                                .split(',')
                                                .map((item) => item.trim())
                                                .filter(Boolean)
                                                .map((tech) => (
                                                    <span
                                                        key={tech}
                                                        className="rounded border border-[#1e2633] bg-[#090b0f] px-2.5 py-1 font-mono text-xs text-[#eef1f4]"
                                                    >
                                                        {tech}
                                                    </span>
                                                ))}
                                        </div>
                                    )}
                                </div>

                                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#1e2633] pt-5">
                                    <Link href={`/products/${vexview.slug}`}>
                                        <GlassShimmerButton type="button" variant="primary">
                                            <span>Inspect Specs</span>
                                            <ArrowRight className="h-4 w-4" />
                                        </GlassShimmerButton>
                                    </Link>
                                    {vexview.repo_url && (
                                        <a href={vexview.repo_url} target="_blank" rel="noreferrer">
                                            <GlassShimmerButton type="button" variant="glass">
                                                <span>Repository</span>
                                                <ExternalLink className="h-3.5 w-3.5" />
                                            </GlassShimmerButton>
                                        </a>
                                    )}
                                </div>
                            </ParticleCard>

                            <div className="lg:col-span-6">
                                <CodeBlock
                                    code={VEXVIEW_SNIPPET}
                                    language="typescript"
                                    accent="#22d3ee"
                                    mode="dark"
                                    filename="vexview.topology.ts"
                                    highlightLines={[3, 4, 5, 6]}
                                    className="h-full"
                                />
                            </div>
                        </div>
                    ) : (
                        <div className="mt-10 rounded-xl border border-[#1e2633] bg-[#0f131a] p-8 text-center">
                            <p className="font-mono text-sm text-[#8b95a5]">
                                VexView is not seeded yet. Run <code className="text-cyan-300">vexcore:seed</code> to
                                populate the showcase.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* Changelog */}
            <section id="changelog" className="border-b border-[#1e2633] bg-[#0f131a]/40 py-20">
                <div className="mx-auto max-w-6xl px-6">
                    <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        Changelog &amp; Releases
                    </h2>

                    <div className="mt-8 divide-y divide-[#1e2633] rounded-xl border border-[#1e2633] bg-[#090b0f]">
                        {posts.length === 0 ? (
                            <p className="p-6 font-mono text-xs text-[#8b95a5]">
                                No published release notes yet.
                            </p>
                        ) : (
                            posts.map((post) => (
                                <article key={post.id} className="p-6">
                                    <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                                        <span className="rounded border border-[#1e2633] bg-[#0f131a] px-2 py-0.5 uppercase text-cyan-300">
                                            {post.tag}
                                        </span>
                                        {post.published_at && (
                                            <span className="text-[#8b95a5]">{post.published_at.slice(0, 10)}</span>
                                        )}
                                    </div>
                                    <h3 className="mt-3 text-lg font-semibold text-white">{post.title}</h3>
                                    <p className="mt-2 text-sm leading-relaxed text-[#8b95a5]">{post.summary}</p>
                                </article>
                            ))
                        )}
                    </div>
                </div>
            </section>

            {/* Contact / Inquiry */}
            <section id="contact" className="py-20">
                <div className="mx-auto grid max-w-6xl gap-12 px-6 lg:grid-cols-12">
                    <div className="lg:col-span-5">
                        <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                            Start a technical inquiry
                        </h2>
                        <p className="mt-4 text-sm leading-relaxed text-[#8b95a5]">
                            Interested in VexView deployment, RouterOS topology integration, or custom infrastructure
                            tooling? Send a message directly to our operator inbox.
                        </p>
                        <div className="mt-6 flex items-center gap-2 font-mono text-xs text-[#8b95a5]">
                            <ShieldCheck className="h-4 w-4 text-emerald-400" />
                            <span>Stored in VexCoreAI SQLite · Rate-limited endpoint</span>
                        </div>
                    </div>

                    <div className="lg:col-span-7">
                        <div className="rounded-xl border border-[#1e2633] bg-[#0f131a] p-6 sm:p-8">
                            {typeof status === 'string' && status.length > 0 && (
                                <div className="mb-6 flex items-center gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
                                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                                    <span>{status}</span>
                                </div>
                            )}

                            <Form action="/inquiries" method="post" resetOnSuccess className="space-y-4">
                                {({ errors, processing }) => (
                                    <>
                                        <div className="grid gap-4 sm:grid-cols-2">
                                            <div>
                                                <label
                                                    htmlFor="name"
                                                    className="mb-1.5 block font-mono text-xs text-[#8b95a5]"
                                                >
                                                    Name
                                                </label>
                                                <input
                                                    id="name"
                                                    name="name"
                                                    type="text"
                                                    required
                                                    placeholder="Your Name"
                                                    className="w-full rounded-md border border-[#1e2633] bg-[#090b0f] px-3.5 py-2 text-sm text-white placeholder-[#4b5563] focus:border-cyan-400 focus:outline-none"
                                                />
                                                {errors.name && (
                                                    <p className="mt-1 text-xs text-rose-400">{errors.name}</p>
                                                )}
                                            </div>
                                            <div>
                                                <label
                                                    htmlFor="email"
                                                    className="mb-1.5 block font-mono text-xs text-[#8b95a5]"
                                                >
                                                    Email
                                                </label>
                                                <input
                                                    id="email"
                                                    name="email"
                                                    type="email"
                                                    required
                                                    placeholder="email@example.com"
                                                    className="w-full rounded-md border border-[#1e2633] bg-[#090b0f] px-3.5 py-2 text-sm text-white placeholder-[#4b5563] focus:border-cyan-400 focus:outline-none"
                                                />
                                                {errors.email && (
                                                    <p className="mt-1 text-xs text-rose-400">{errors.email}</p>
                                                )}
                                            </div>
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="subject"
                                                className="mb-1.5 block font-mono text-xs text-[#8b95a5]"
                                            >
                                                Subject
                                            </label>
                                            <input
                                                id="subject"
                                                name="subject"
                                                type="text"
                                                required
                                                placeholder="Topic or deployment scope"
                                                className="w-full rounded-md border border-[#1e2633] bg-[#090b0f] px-3.5 py-2 text-sm text-white placeholder-[#4b5563] focus:border-cyan-400 focus:outline-none"
                                            />
                                            {errors.subject && (
                                                <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>
                                            )}
                                        </div>

                                        <div>
                                            <label
                                                htmlFor="message"
                                                className="mb-1.5 block font-mono text-xs text-[#8b95a5]"
                                            >
                                                Message
                                            </label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                rows={4}
                                                required
                                                placeholder="Drop your message here..."
                                                className="w-full rounded-md border border-[#1e2633] bg-[#090b0f] px-3.5 py-2 text-sm text-white placeholder-[#4b5563] focus:border-cyan-400 focus:outline-none"
                                            />
                                            {errors.message && (
                                                <p className="mt-1 text-xs text-rose-400">{errors.message}</p>
                                            )}
                                        </div>

                                        <GlassShimmerButton type="submit" variant="primary" disabled={processing}>
                                            <Send className="h-4 w-4" />
                                            <span>{processing ? 'Sending...' : 'Send Inquiry'}</span>
                                        </GlassShimmerButton>
                                    </>
                                )}
                            </Form>
                        </div>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
