import { Form, Head, Link, usePage } from '@inertiajs/react';
import { Box, FileText, KeyRound, LogOut, Mail, Server, Terminal } from 'lucide-react';
import type { DashboardStats, Inquiry, Product, Service, SharedProps } from '../../types';

interface DashboardProps {
    stats: DashboardStats;
    products: Product[];
    services: Service[];
    inquiries: Inquiry[];
}

export default function Dashboard({ stats, products, services, inquiries }: DashboardProps) {
    const { auth } = usePage<SharedProps>().props;
    const user = auth?.user;

    const cards = [
        { label: 'Products', value: stats.products, icon: Box, color: 'text-cyan-400' },
        { label: 'Changelog Posts', value: stats.posts, icon: FileText, color: 'text-emerald-400' },
        { label: 'Unread Inquiries', value: stats.unreadInquiries, icon: Mail, color: 'text-amber-400' },
        { label: 'Ops Services', value: stats.services, icon: Server, color: 'text-indigo-400' },
        { label: 'API Keys', value: stats.apiKeys, icon: KeyRound, color: 'text-rose-400' },
    ];

    return (
        <div className="min-h-screen bg-[#090b0f] text-[#eef1f4]">
            <Head title="Operator Portal — VexCoreAI" />

            <header className="border-b border-[#1e2633] bg-[#0f131a]">
                <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                    <div className="flex items-center gap-4">
                        <Link href="/" className="flex items-center gap-2 font-mono text-sm font-semibold text-white">
                            <Terminal className="h-4 w-4 text-cyan-400" />
                            <span>VEXCORE // PORTAL</span>
                        </Link>
                        {user && (
                            <span className="hidden rounded border border-[#1e2633] bg-[#090b0f] px-2 py-0.5 font-mono text-xs text-[#8b95a5] sm:inline-block">
                                {user.email} ({user.role})
                            </span>
                        )}
                    </div>

                    <div className="flex items-center gap-3">
                        <Link
                            href="/"
                            className="rounded-md border border-[#1e2633] px-3 py-1.5 font-mono text-xs text-[#8b95a5] transition-colors hover:text-white"
                        >
                            Public Site
                        </Link>
                        <Form action="/logout" method="post">
                            {({ processing }) => (
                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="inline-flex items-center gap-1.5 rounded-md border border-[#1e2633] bg-[#090b0f] px-3 py-1.5 font-mono text-xs text-rose-300 transition-colors hover:border-rose-500/40"
                                >
                                    <LogOut className="h-3.5 w-3.5" />
                                    Sign out
                                </button>
                            )}
                        </Form>
                    </div>
                </div>
            </header>

            <main className="mx-auto max-w-6xl space-y-10 px-6 py-10">
                {/* Summary Stats */}
                <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
                    {cards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <div
                                key={card.label}
                                className="rounded-xl border border-[#1e2633] bg-[#0f131a] p-5"
                            >
                                <div className="flex items-center justify-between">
                                    <span className="font-mono text-xs text-[#8b95a5]">{card.label}</span>
                                    <Icon className={`h-4 w-4 ${card.color}`} />
                                </div>
                                <p className="mt-3 font-mono text-2xl font-bold text-white">{card.value}</p>
                            </div>
                        );
                    })}
                </section>

                {/* Ops / Service Directory */}
                <section className="rounded-xl border border-[#1e2633] bg-[#0f131a] p-6">
                    <div className="flex items-center justify-between border-b border-[#1e2633] pb-4">
                        <div>
                            <h2 className="text-lg font-semibold text-white">Ops Service Directory</h2>
                            <p className="mt-0.5 text-xs text-[#8b95a5]">
                                Internal endpoints &amp; Cloudflare Tunnel hostnames
                            </p>
                        </div>
                        <span className="font-mono text-xs text-cyan-400">{services.length} registered</span>
                    </div>

                    <div className="mt-4 overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="border-b border-[#1e2633] font-mono text-xs text-[#8b95a5]">
                                <tr>
                                    <th className="py-2.5 pr-4">Service</th>
                                    <th className="py-2.5 pr-4">Host</th>
                                    <th className="py-2.5 pr-4">Internal Endpoint</th>
                                    <th className="py-2.5 pr-4">Public URL</th>
                                    <th className="py-2.5">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#1e2633] font-mono text-xs">
                                {services.map((service) => (
                                    <tr key={service.id}>
                                        <td className="py-3 pr-4 font-semibold text-white">{service.name}</td>
                                        <td className="py-3 pr-4 text-[#8b95a5]">{service.host}</td>
                                        <td className="py-3 pr-4 text-[#8b95a5]">{service.endpoint_url}</td>
                                        <td className="py-3 pr-4">
                                            {service.public_url ? (
                                                <a
                                                    href={service.public_url}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="text-cyan-400 hover:underline"
                                                >
                                                    {service.public_url}
                                                </a>
                                            ) : (
                                                <span className="text-[#4b5563]">—</span>
                                            )}
                                        </td>
                                        <td className="py-3 text-emerald-400">{service.status}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </section>

                {/* Products & Recent Inquiries */}
                <div className="grid gap-6 lg:grid-cols-2">
                    <section className="rounded-xl border border-[#1e2633] bg-[#0f131a] p-6">
                        <h2 className="border-b border-[#1e2633] pb-4 text-lg font-semibold text-white">
                            Showcase Products
                        </h2>
                        <div className="mt-4 space-y-3">
                            {products.map((product) => (
                                <div
                                    key={product.id}
                                    className="flex items-center justify-between rounded-lg border border-[#1e2633] bg-[#090b0f] px-4 py-3"
                                >
                                    <div>
                                        <p className="font-medium text-white">{product.name}</p>
                                        <p className="text-xs text-[#8b95a5]">{product.tagline}</p>
                                    </div>
                                    <Link
                                        href={`/products/${product.slug}`}
                                        className="font-mono text-xs text-cyan-400 hover:underline"
                                    >
                                        View
                                    </Link>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="rounded-xl border border-[#1e2633] bg-[#0f131a] p-6">
                        <h2 className="border-b border-[#1e2633] pb-4 text-lg font-semibold text-white">
                            Recent Inquiries
                        </h2>
                        <div className="mt-4 space-y-3">
                            {inquiries.length === 0 ? (
                                <p className="font-mono text-xs text-[#8b95a5]">No inquiries received yet.</p>
                            ) : (
                                inquiries.map((inquiry) => (
                                    <div
                                        key={inquiry.id}
                                        className="rounded-lg border border-[#1e2633] bg-[#090b0f] px-4 py-3"
                                    >
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-sm font-medium text-white">{inquiry.subject}</p>
                                            <span className="font-mono text-[11px] uppercase text-amber-400">
                                                {inquiry.status}
                                            </span>
                                        </div>
                                        <p className="mt-1 font-mono text-xs text-[#8b95a5]">
                                            {inquiry.name} · {inquiry.email}
                                        </p>
                                        <p className="mt-2 text-xs text-[#8b95a5]">{inquiry.message}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </section>
                </div>
            </main>
        </div>
    );
}
