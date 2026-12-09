import { Form, Head, Link } from '@inertiajs/react';
import { Lock, Terminal } from 'lucide-react';
import { PublicLayout } from '../../layouts/PublicLayout';

export default function Login() {
    return (
        <PublicLayout>
            <Head title="Operator Sign In — VexCoreAI" />

            <section className="mx-auto flex max-w-md flex-col justify-center px-6 py-20">
                <div className="rounded-xl border border-[#1e2633] bg-[#0f131a] p-8 shadow-2xl">
                    <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-lg border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                            <Terminal className="h-5 w-5" />
                        </span>
                        <div>
                            <h1 className="text-lg font-semibold text-white">Operator Portal</h1>
                            <p className="font-mono text-xs text-[#8b95a5]">Private access · Invite / CLI seeded</p>
                        </div>
                    </div>

                    <Form action="/login" method="post" className="mt-7 space-y-4">
                        {({ errors, processing }) => (
                            <>
                                <div>
                                    <label htmlFor="email" className="mb-1.5 block font-mono text-xs text-[#8b95a5]">
                                        Email
                                    </label>
                                    <input
                                        id="email"
                                        name="email"
                                        type="email"
                                        required
                                        autoComplete="email"
                                        placeholder="admin@vexcore.ai.id"
                                        className="w-full rounded-md border border-[#1e2633] bg-[#090b0f] px-3.5 py-2 text-sm text-white placeholder-[#4b5563] focus:border-cyan-400 focus:outline-none"
                                    />
                                    {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                                </div>

                                <div>
                                    <label
                                        htmlFor="password"
                                        className="mb-1.5 block font-mono text-xs text-[#8b95a5]"
                                    >
                                        Password
                                    </label>
                                    <input
                                        id="password"
                                        name="password"
                                        type="password"
                                        required
                                        autoComplete="current-password"
                                        className="w-full rounded-md border border-[#1e2633] bg-[#090b0f] px-3.5 py-2 text-sm text-white placeholder-[#4b5563] focus:border-cyan-400 focus:outline-none"
                                    />
                                    {errors.password && (
                                        <p className="mt-1 text-xs text-rose-400">{errors.password}</p>
                                    )}
                                </div>

                                <label className="flex items-center gap-2 text-xs text-[#8b95a5]">
                                    <input
                                        type="checkbox"
                                        name="remember"
                                        value="true"
                                        className="h-3.5 w-3.5 rounded border-[#1e2633] bg-[#090b0f] text-cyan-400"
                                    />
                                    <span>Keep session active</span>
                                </label>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-md bg-cyan-400 px-4 py-2.5 text-sm font-semibold text-[#090b0f] transition-colors hover:bg-cyan-300 disabled:opacity-60"
                                >
                                    <Lock className="h-4 w-4" />
                                    {processing ? 'Signing in...' : 'Sign in'}
                                </button>
                            </>
                        )}
                    </Form>

                    <div className="mt-6 border-t border-[#1e2633] pt-4 text-center">
                        <Link href="/" className="font-mono text-xs text-[#8b95a5] transition-colors hover:text-white">
                            ← Return to public landing
                        </Link>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
