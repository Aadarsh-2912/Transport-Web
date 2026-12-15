import React from 'react';

const items = [
    { title: 'Locations', icon: 'bi-geo-alt-fill', tone: 'blue', text: 'Cities, depots and pick-up points with country and state.' },
    { title: 'Vehicles', icon: 'bi-truck', tone: 'green', text: 'Lorries, registration, RTO details, types and groups.' },
    { title: 'Drivers', icon: 'bi-person-badge', tone: 'amber', text: 'Driver records linked to the vehicles they run.' },
    { title: 'Accounts', icon: 'bi-journal-bookmark', tone: 'violet', text: 'Party ledgers with account groups and types.' },
    { title: 'Cargo', icon: 'bi-box-seam', tone: 'blue', text: 'Goods and material categories used on lorry receipts.' },
    { title: 'Financial years', icon: 'bi-calendar-range', tone: 'green', text: 'Open and close years for billing and vouchers.' },
];

const Master = () => (
    <>
        <div className="tp-hello">
            <div>
                <h2>Master data</h2>
                <p>The reference data every LR, bill and voucher is built on.</p>
            </div>
        </div>
        <div className="tp-master">
            {items.map((i) => (
                <div key={i.title} className="tp-card tp-master__item" tabIndex={0}>
                    <span className={`tp-kpi__icon ${i.tone}`}><i className={`bi ${i.icon}`}></i></span>
                    <h4>{i.title}</h4>
                    <p>{i.text}</p>
                    <span className="go">Manage <i className="bi bi-arrow-right"></i></span>
                </div>
            ))}
        </div>
    </>
);

export default Master;
