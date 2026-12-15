import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';

const titles = {
    '/dashboard': ['Dashboard', 'Overview'],
    '/dashboard/company/create': ['Create Company', 'Organisation'],
    '/dashboard/employee/create': ['Create Employee', 'Organisation'],
    '/dashboard/roles': ['Role Permission', 'Organisation'],
    '/dashboard/master': ['Master Data', 'Data'],
};

const Header = () => {
    const { pathname } = useLocation();
    const [title, section] = titles[pathname] || ['Dashboard', 'Overview'];

    // Mock data for dropdowns
    const companies = ['TransLogistics Ltd.', 'Speedy Cargo', 'FastTrack Shipping'];
    const branches = ['Head Office - Mumbai', 'Delhi Branch', 'Bangalore Hub'];
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

    const [company, setCompany] = useState(companies[0]);
    const [branch, setBranch] = useState(branches[0]);
    const [year, setYear] = useState(currentYear);

    return (
        <header className="tp-header">
            <div>
                <div className="tp-crumbs">
                    <span>{section}</span>
                    <i className="bi bi-chevron-right" style={{ fontSize: 9 }}></i>
                    <span>{title}</span>
                </div>
                <h1 className="tp-title">{title}</h1>
            </div>

            <div className="tp-header__right">
                <div className="tp-ctx">
                    <label className="tp-ctx__item">
                        <i className="bi bi-building"></i>
                        <select className="tp-select" value={company} onChange={(e) => setCompany(e.target.value)} aria-label="Company">
                            {companies.map((c) => <option key={c}>{c}</option>)}
                        </select>
                    </label>
                    <label className="tp-ctx__item">
                        <i className="bi bi-geo-alt"></i>
                        <select className="tp-select" value={branch} onChange={(e) => setBranch(e.target.value)} aria-label="Branch">
                            {branches.map((b) => <option key={b}>{b}</option>)}
                        </select>
                    </label>
                    <label className="tp-ctx__item">
                        <i className="bi bi-calendar3"></i>
                        <select className="tp-select" value={year} onChange={(e) => setYear(e.target.value)} aria-label="Financial year">
                            {years.map((y) => <option key={y} value={y}>{y}-{String(y + 1).slice(2)}</option>)}
                        </select>
                    </label>
                </div>

                <button className="tp-btn tp-btn--primary" type="button">
                    <i className="bi bi-plus-lg"></i>
                    LR Create
                </button>

                <button className="tp-icon-btn" type="button" aria-label="Notifications">
                    <i className="bi bi-bell"></i>
                    <span className="dot"></span>
                </button>
            </div>
        </header>
    );
};

export default Header;
