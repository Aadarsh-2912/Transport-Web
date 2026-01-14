import React, { useState } from 'react';

const Header = () => {
    // Mock data for dropdowns
    const companies = ["TransLogistics Ltd.", "Speedy Cargo", "FastTrack Shipping"];
    const branches = ["Head Office - Mumbai", "Delhi Branch", "Bangalore Hub"];
    const currentYear = new Date().getFullYear();
    const years = Array.from({ length: 5 }, (_, i) => currentYear - i);

    const [selectedCompany, setSelectedCompany] = useState(companies[0]);
    const [selectedBranch, setSelectedBranch] = useState(branches[0]);
    const [selectedYear, setSelectedYear] = useState(currentYear);

    return (
        <header className="top-header">
            <div className="header-controls">
                <div className="control-group">
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Company:</span>
                    <select
                        className="glass-select"
                        value={selectedCompany}
                        onChange={(e) => setSelectedCompany(e.target.value)}
                    >
                        {companies.map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                </div>

                <div className="control-group">
                    <span style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Branch:</span>
                    <select
                        className="glass-select"
                        value={selectedBranch}
                        onChange={(e) => setSelectedBranch(e.target.value)}
                    >
                        {branches.map(b => <option key={b} value={b}>{b}</option>)}
                    </select>
                </div>
            </div>

            <div className="header-controls">
                <button className="btn-primary-glass">
                    <i className="bi bi-plus-lg"></i>
                    LR+ Create
                </button>

                <div className="control-group">
                    <select
                        className="glass-select"
                        style={{ minWidth: '100px' }}
                        value={selectedYear}
                        onChange={(e) => setSelectedYear(e.target.value)}
                    >
                        {years.map(y => <option key={y} value={y}>{y}-{y + 1}</option>)}
                    </select>
                </div>
            </div>
        </header>
    );
};

export default Header;
