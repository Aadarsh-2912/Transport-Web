import React from 'react';

const EmployeeCreate = () => (
    <div className="tp-form-grid">
        <form className="tp-card" onSubmit={(e) => e.preventDefault()}>
            <div className="tp-section">
                <h4>Personal details</h4>
                <p>Basic information about the new team member.</p>
                <div className="tp-fields">
                    <div className="tp-field">
                        <label htmlFor="fn">First name</label>
                        <input id="fn" className="tp-input" placeholder="First name" />
                    </div>
                    <div className="tp-field">
                        <label htmlFor="ln">Last name</label>
                        <input id="ln" className="tp-input" placeholder="Last name" />
                    </div>
                    <div className="tp-field">
                        <label htmlFor="em">Email address</label>
                        <input id="em" type="email" className="tp-input" placeholder="name@company.com" />
                    </div>
                    <div className="tp-field">
                        <label htmlFor="mb">Mobile number</label>
                        <input id="mb" className="tp-input" placeholder="+91" />
                    </div>
                </div>
            </div>

            <div className="tp-section">
                <h4>Access</h4>
                <p>Where this person works and what they can do.</p>
                <div className="tp-fields">
                    <div className="tp-field">
                        <label htmlFor="rl">Role</label>
                        <select id="rl" className="tp-select-box tp-input" defaultValue="Dispatcher">
                            {['Admin', 'Manager', 'Accountant', 'Dispatcher', 'Driver'].map((r) => <option key={r}>{r}</option>)}
                        </select>
                    </div>
                    <div className="tp-field">
                        <label htmlFor="br">Branch</label>
                        <select id="br" className="tp-select-box tp-input" defaultValue="Head Office - Mumbai">
                            {['Head Office - Mumbai', 'Delhi Branch', 'Bangalore Hub'].map((b) => <option key={b}>{b}</option>)}
                        </select>
                    </div>
                </div>
            </div>

            <div className="tp-form-foot">
                <button type="reset" className="tp-btn tp-btn--ghost">Cancel</button>
                <button type="submit" className="tp-btn tp-btn--primary"><i className="bi bi-person-plus"></i> Create employee</button>
            </div>
        </form>

        <aside className="tp-card">
            <div className="tp-card__head"><h3>How access works</h3></div>
            <div className="tp-card__body tp-tips">
                <div className="tp-tip"><i className="bi bi-shield-check"></i><div><b>Role based</b>Permissions come from the role you pick. Adjust them under Role Permission.</div></div>
                <div className="tp-tip"><i className="bi bi-envelope-paper"></i><div><b>Invite by email</b>The employee sets their own password on first sign in.</div></div>
            </div>
        </aside>
    </div>
);

export default EmployeeCreate;
