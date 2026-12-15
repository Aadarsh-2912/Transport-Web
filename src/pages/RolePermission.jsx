import React, { useState } from 'react';

const roles = ['Admin', 'Manager', 'Accountant', 'Dispatcher', 'Driver'];
const modules = ['Companies', 'Employees', 'Vehicles', 'Drivers', 'Lorry receipts', 'Bills', 'Vouchers', 'Reports'];
const actions = ['View', 'Create', 'Edit', 'Delete'];

// Starting permissions per role: [view, create, edit, delete]
const presets = {
    Admin: () => [1, 1, 1, 1],
    Manager: (m) => (m === 'Companies' ? [1, 0, 0, 0] : [1, 1, 1, 0]),
    Accountant: (m) => (['Bills', 'Vouchers', 'Reports'].includes(m) ? [1, 1, 1, 0] : [1, 0, 0, 0]),
    Dispatcher: (m) => (['Lorry receipts', 'Vehicles', 'Drivers'].includes(m) ? [1, 1, 1, 0] : [0, 0, 0, 0]),
    Driver: (m) => (m === 'Lorry receipts' ? [1, 0, 0, 0] : [0, 0, 0, 0]),
};

const build = (role) =>
    Object.fromEntries(modules.map((m) => [m, presets[role](m).map(Boolean)]));

const RolePermission = () => {
    const [role, setRole] = useState('Dispatcher');
    const [perms, setPerms] = useState(() => Object.fromEntries(roles.map((r) => [r, build(r)])));

    const toggle = (m, i) =>
        setPerms((p) => ({
            ...p,
            [role]: { ...p[role], [m]: p[role][m].map((v, k) => (k === i ? !v : v)) },
        }));

    const granted = Object.values(perms[role]).flat().filter(Boolean).length;
    const total = modules.length * actions.length;

    return (
        <>
            <div className="tp-hello">
                <div>
                    <h2>Role permissions</h2>
                    <p>Choose a role and decide what it can do in each module.</p>
                </div>
                <div className="tp-tabs" role="tablist" aria-label="Roles">
                    {roles.map((r) => (
                        <button key={r} role="tab" aria-selected={role === r} className={`tp-tab${role === r ? ' is-on' : ''}`} onClick={() => setRole(r)}>
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            <div className="tp-card">
                <div className="tp-card__head">
                    <h3>{role}</h3>
                    <span>{granted} of {total} permissions enabled</span>
                </div>
                <table className="tp-table tp-matrix">
                    <thead>
                        <tr>
                            <th>Module</th>
                            {actions.map((a) => <th key={a}>{a}</th>)}
                        </tr>
                    </thead>
                    <tbody>
                        {modules.map((m) => (
                            <tr key={m}>
                                <td><b style={{ fontWeight: 600 }}>{m}</b></td>
                                {actions.map((a, i) => (
                                    <td key={a}>
                                        <label className="tp-switch">
                                            <input type="checkbox" checked={perms[role][m][i]} onChange={() => toggle(m, i)} aria-label={`${role} ${a} ${m}`} />
                                            <span></span>
                                        </label>
                                    </td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="tp-form-foot">
                    <button type="button" className="tp-btn tp-btn--ghost" onClick={() => setPerms((p) => ({ ...p, [role]: build(role) }))}>Reset</button>
                    <button type="button" className="tp-btn tp-btn--primary"><i className="bi bi-check2"></i> Save changes</button>
                </div>
            </div>
        </>
    );
};

export default RolePermission;
