import React from 'react';
import { Link } from 'react-router-dom';

// Sample figures until the dashboard endpoints are wired in.
const kpis = [
    { label: 'Total Lorries', value: '124', icon: 'bi-truck', tone: 'blue', note: <><b className="up">+12</b> this month</> },
    { label: 'Active Trips', value: '45', icon: 'bi-geo-alt-fill', tone: 'green', note: <><b className="up">8</b> arriving today</> },
    { label: 'Pending LRs', value: '12', icon: 'bi-file-earmark-text', tone: 'amber', note: <b className="warn">Action required</b> },
    { label: 'Revenue (MTD)', value: '₹18.4L', icon: 'bi-currency-rupee', tone: 'violet', note: <><b className="up">+8.2%</b> vs last month</> },
];

const lrs = [
    { no: 'LR-20418', party: 'Shree Steel Traders', route: 'Mumbai → Pune', vehicle: 'MH 04 KL 2291', status: 'In transit', tone: 'blue' },
    { no: 'LR-20417', party: 'Apex Agro Foods', route: 'Delhi → Jaipur', vehicle: 'DL 1G 7740', status: 'Delivered', tone: 'green' },
    { no: 'LR-20416', party: 'Nova Pharma Ltd.', route: 'Bangalore → Chennai', vehicle: 'KA 01 AB 5512', status: 'Pending', tone: 'amber' },
    { no: 'LR-20415', party: 'Kiran Textiles', route: 'Surat → Mumbai', vehicle: 'GJ 05 XY 9086', status: 'In transit', tone: 'blue' },
    { no: 'LR-20414', party: 'Bharat Cement', route: 'Nagpur → Hyderabad', vehicle: 'MH 31 ZQ 1175', status: 'Delivered', tone: 'green' },
];

const fleet = [
    { label: 'On trip', value: 45, color: '#4f46e5' },
    { label: 'Available', value: 61, color: '#10b981' },
    { label: 'Maintenance', value: 18, color: '#f59e0b' },
];
const fleetTotal = fleet.reduce((s, f) => s + f.value, 0);

const actions = [
    { to: '/dashboard/company/create', icon: 'bi-building-add', text: 'New company' },
    { to: '/dashboard/employee/create', icon: 'bi-person-plus', text: 'Add employee' },
    { to: '/dashboard/roles', icon: 'bi-shield-lock', text: 'Set permissions' },
    { to: '/dashboard/master', icon: 'bi-database-gear', text: 'Master data' },
];

const DashboardHome = () => (
    <>
        <div className="tp-hello">
            <div>
                <h2>Welcome back</h2>
                <p>Here is what is happening across your fleet today.</p>
            </div>
            <span className="tp-badge"><i className="bi bi-info-circle"></i> Sample data</span>
        </div>

        <section className="tp-kpis">
            {kpis.map((k) => (
                <div key={k.label} className="tp-card tp-kpi">
                    <div className="tp-kpi__top">
                        {k.label}
                        <span className={`tp-kpi__icon ${k.tone}`}><i className={`bi ${k.icon}`}></i></span>
                    </div>
                    <div className="tp-kpi__value">{k.value}</div>
                    <div className="tp-kpi__note">{k.note}</div>
                </div>
            ))}
        </section>

        <section className="tp-grid">
            <div className="tp-card">
                <div className="tp-card__head">
                    <h3>Recent lorry receipts</h3>
                    <span>Last 5 LRs</span>
                </div>
                <table className="tp-table">
                    <thead>
                        <tr><th>LR no.</th><th>Party</th><th>Vehicle</th><th>Status</th></tr>
                    </thead>
                    <tbody>
                        {lrs.map((r) => (
                            <tr key={r.no}>
                                <td className="mono">{r.no}</td>
                                <td>{r.party}<small>{r.route}</small></td>
                                <td>{r.vehicle}</td>
                                <td><span className={`tp-pill ${r.tone}`}>{r.status}</span></td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="tp-stack">
                <div className="tp-card">
                    <div className="tp-card__head">
                        <h3>Fleet status</h3>
                        <span>{fleetTotal} vehicles</span>
                    </div>
                    <div className="tp-card__body">
                        <div className="tp-bar">
                            {fleet.map((f) => (
                                <span key={f.label} style={{ width: `${(f.value / fleetTotal) * 100}%`, background: f.color }}></span>
                            ))}
                        </div>
                        <div className="tp-legend">
                            {fleet.map((f) => (
                                <div key={f.label}>
                                    <span><i style={{ background: f.color }}></i>{f.label}</span>
                                    <b>{f.value}</b>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="tp-card">
                    <div className="tp-card__head"><h3>Quick actions</h3></div>
                    <div className="tp-card__body">
                        <div className="tp-actions">
                            {actions.map((a) => (
                                <Link key={a.to} to={a.to} className="tp-action">
                                    <i className={`bi ${a.icon}`}></i>
                                    {a.text}
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
);

export default DashboardHome;
