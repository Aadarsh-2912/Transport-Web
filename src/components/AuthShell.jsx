import React from 'react';

const points = [
    { icon: 'bi-file-earmark-text', text: 'Lorry receipts, bills and vouchers in one place' },
    { icon: 'bi-truck', text: 'Vehicles, drivers and trips across every branch' },
    { icon: 'bi-shield-check', text: 'Role based access for your whole team' },
];

const AuthShell = ({ children }) => (
    <div className="min-h-[100dvh] w-full flex font-sans bg-white">
        <aside
            className="hidden lg:flex lg:w-[46%] relative overflow-hidden flex-col justify-between p-12 text-white"
            style={{ background: 'linear-gradient(150deg, #0b1226 0%, #1e1b4b 55%, #4338ca 120%)' }}
        >
            <div
                aria-hidden="true"
                className="absolute -top-24 -right-24 h-80 w-80 rounded-full opacity-40"
                style={{ background: 'radial-gradient(circle, #818cf8, transparent 65%)' }}
            />
            <div
                aria-hidden="true"
                className="absolute -bottom-32 -left-20 h-96 w-96 rounded-full opacity-25"
                style={{ background: 'radial-gradient(circle, #38bdf8, transparent 65%)' }}
            />

            <div className="relative flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center">
                    <i className="bi bi-truck-front-fill text-xl"></i>
                </div>
                <span className="text-xl font-bold tracking-tight">TransportPro</span>
            </div>

            <div className="relative">
                <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
                    Run your fleet,<br />not your paperwork.
                </h2>
                <p className="mt-4 text-indigo-200 max-w-sm">
                    One workspace for transport companies to manage operations, billing and people.
                </p>
                <ul className="mt-10 space-y-4">
                    {points.map((p) => (
                        <li key={p.text} className="flex items-center gap-3 text-sm text-indigo-100">
                            <span className="h-9 w-9 rounded-lg bg-white/10 flex items-center justify-center">
                                <i className={`bi ${p.icon}`}></i>
                            </span>
                            {p.text}
                        </li>
                    ))}
                </ul>
            </div>

            <p className="relative text-xs text-indigo-300">&copy; TransportPro</p>
        </aside>

        <main className="flex-1 flex items-center justify-center bg-gray-50 px-4 py-10 overflow-y-auto">
            {children}
        </main>
    </div>
);

export default AuthShell;
