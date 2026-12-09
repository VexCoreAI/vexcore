import { Head, Link } from '@inertiajs/react';

interface ErrorProps {
    status: number;
    message?: string;
}

const TITLES: Record<number, string> = {
    403: 'Forbidden',
    404: 'Not Found',
    419: 'Session Expired',
    429: 'Too Many Requests',
    500: 'Server Error',
    503: 'Service Unavailable',
};

export default function ErrorPage({ status, message }: ErrorProps) {
    const title = TITLES[status] ?? 'Error';

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-[#090b0f] px-6 text-center text-[#eef1f4]">
            <Head title={`${status} ${title} — VexCoreAI`} />
            <p className="font-mono text-sm text-cyan-400">HTTP // {status}</p>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">{title}</h1>
            <p className="mt-3 max-w-md text-sm text-[#8b95a5]">
                {message ?? 'The requested resource could not be loaded.'}
            </p>
            <Link
                href="/"
                className="mt-8 rounded-md border border-[#1e2633] bg-[#0f131a] px-4 py-2 font-mono text-xs text-white transition-colors hover:border-cyan-500/40"
            >
                Return Home
            </Link>
        </div>
    );
}
