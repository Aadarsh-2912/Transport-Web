import React from 'react';

const CreateCompany = () => {
    return (
        <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Create New Company</h2>
            <form style={{ maxWidth: '600px' }}>
                <div style={{ marginBottom: '15px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Company Name</label>
                    <input type="text" className="glass-select" style={{ width: '100%', padding: '12px' }} placeholder="Enter company name" />
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '15px' }}>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Registration No.</label>
                        <input type="text" className="glass-select" style={{ width: '100%', padding: '12px' }} placeholder="GST/Reg No" />
                    </div>
                    <div>
                        <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Established Year</label>
                        <input type="number" className="glass-select" style={{ width: '100%', padding: '12px' }} placeholder="2024" />
                    </div>
                </div>
                <div style={{ marginBottom: '20px' }}>
                    <label style={{ display: 'block', marginBottom: '8px', color: 'var(--text-muted)' }}>Address</label>
                    <textarea className="glass-select" style={{ width: '100%', padding: '12px', minHeight: '100px' }} placeholder="Enter full address"></textarea>
                </div>
                <button type="button" className="btn-primary-glass">Create Company</button>
            </form>
        </div>
    );
};

export default CreateCompany;
