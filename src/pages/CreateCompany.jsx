import React from 'react';

const tips = [
    { icon: 'bi-receipt', title: 'Use the GST number', text: 'Registration details print on every LR, bill and voucher.' },
    { icon: 'bi-calendar-check', title: 'Financial years', text: 'Add a financial year after creating the company to start billing.' },
    { icon: 'bi-geo-alt', title: 'Branches', text: 'Locations and branches are managed from Master once the company exists.' },
];

const CreateCompany = () => (
    <div className="tp-form-grid">
        <form className="tp-card" onSubmit={(e) => e.preventDefault()}>
            <div className="tp-section">
                <h4>Company details</h4>
                <p>The name your customers and staff will see across TransportPro.</p>
                <div className="tp-fields">
                    <div className="tp-field full">
                        <label htmlFor="cname">Company name</label>
                        <input id="cname" className="tp-input" placeholder="Enter company name" />
                    </div>
                </div>
            </div>

            <div className="tp-section">
                <h4>Registration</h4>
                <p>Statutory identifiers used on invoices and compliance reports.</p>
                <div className="tp-fields">
                    <div className="tp-field">
                        <label htmlFor="reg">Registration no.</label>
                        <input id="reg" className="tp-input" placeholder="GST / Reg No" />
                    </div>
                    <div className="tp-field">
                        <label htmlFor="year">Established year</label>
                        <input id="year" type="number" className="tp-input" placeholder="2024" />
                    </div>
                </div>
            </div>

            <div className="tp-section">
                <h4>Address</h4>
                <p>Registered office address.</p>
                <div className="tp-fields">
                    <div className="tp-field full">
                        <label htmlFor="addr">Full address</label>
                        <textarea id="addr" className="tp-textarea" placeholder="Enter full address"></textarea>
                    </div>
                </div>
            </div>

            <div className="tp-form-foot">
                <button type="reset" className="tp-btn tp-btn--ghost">Cancel</button>
                <button type="submit" className="tp-btn tp-btn--primary"><i className="bi bi-check2"></i> Create company</button>
            </div>
        </form>

        <aside className="tp-card">
            <div className="tp-card__head"><h3>Before you start</h3></div>
            <div className="tp-card__body tp-tips">
                {tips.map((t) => (
                    <div key={t.title} className="tp-tip">
                        <i className={`bi ${t.icon}`}></i>
                        <div><b>{t.title}</b>{t.text}</div>
                    </div>
                ))}
            </div>
        </aside>
    </div>
);

export default CreateCompany;
