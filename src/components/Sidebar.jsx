import React from 'react';
import { NavLink } from 'react-router-dom';

const groups = [
    {
        label: 'Overview',
        links: [{ to: '/dashboard', icon: 'bi-grid-1x2-fill', text: 'Dashboard', end: true }],
    },
    {
        label: 'Organisation',
        links: [
            { to: '/dashboard/company/create', icon: 'bi-building-add', text: 'Create Company' },
            { to: '/dashboard/employee/create', icon: 'bi-person-plus', text: 'Create Employee' },
            { to: '/dashboard/roles', icon: 'bi-shield-lock', text: 'Role Permission' },
        ],
    },
    {
        label: 'Data',
        links: [{ to: '/dashboard/master', icon: 'bi-database-gear', text: 'Master' }],
    },
];

const Sidebar = () => (
    <aside className="tp-sidebar">
        <div className="tp-brand">
            <div className="tp-brand__mark"><i className="bi bi-truck-front-fill"></i></div>
            <div>
                <div className="tp-brand__name">TransportPro</div>
                <div className="tp-brand__tag">Fleet &amp; Logistics</div>
            </div>
        </div>

        <nav>
            {groups.map((g) => (
                <div key={g.label}>
                    <div className="tp-nav__label">{g.label}</div>
                    {g.links.map((l) => (
                        <NavLink
                            key={l.to}
                            to={l.to}
                            end={l.end}
                            className={({ isActive }) => `tp-nav__link${isActive ? ' is-active' : ''}`}
                        >
                            <i className={`bi ${l.icon}`}></i>
                            <span>{l.text}</span>
                        </NavLink>
                    ))}
                </div>
            ))}
        </nav>

        <div className="tp-sidebar__foot">
            <div className="tp-avatar">AD</div>
            <div>
                <b>Admin</b>
                <span>TransLogistics Ltd.</span>
            </div>
        </div>
    </aside>
);

export default Sidebar;
