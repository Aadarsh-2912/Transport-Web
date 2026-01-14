import React from 'react';

const Master = () => {
    return (
        <div className="card">
            <h2 style={{ marginBottom: '20px' }}>Master Data Management</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                {['Vehicle Types', 'Cities', 'Routes', 'Expense Categories', 'Party Master', 'Driver Master'].map(item => (
                    <div key={item} style={{
                        background: 'rgba(255,255,255,0.05)',
                        padding: '20px',
                        borderRadius: '10px',
                        cursor: 'pointer',
                        border: '1px solid transparent',
                        transition: 'all 0.2s'
                    }}
                        onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-accent)'; }}
                        onMouseOut={(e) => { e.currentTarget.style.borderColor = 'transparent'; }}
                    >
                        <h4 style={{ color: '#f1f5f9' }}>{item}</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '5px' }}>Manage {item.toLowerCase()}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Master;
