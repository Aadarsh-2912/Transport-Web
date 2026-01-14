import React from 'react';

const DashboardHome = () => {
    return (
        <div className="card">
            <h1>Welcome to TransportPro Dashboard</h1>
            <p style={{ color: 'var(--text-muted)', marginTop: '10px' }}>
                Select an option from the sidebar to get started.
            </p>

            <div style={{ marginTop: '30px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                <div style={{ background: 'rgba(59, 130, 246, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(59, 130, 246, 0.2)' }}>
                    <h3 style={{ color: '#60a5fa' }}>Total Lorries</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '10px 0' }}>124</p>
                    <span style={{ fontSize: '0.8rem', color: '#93c5fd' }}>+12 this month</span>
                </div>

                <div style={{ background: 'rgba(16, 185, 129, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
                    <h3 style={{ color: '#34d399' }}>Active Trips</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '10px 0' }}>45</p>
                    <span style={{ fontSize: '0.8rem', color: '#6ee7b7' }}>8 arriving today</span>
                </div>

                <div style={{ background: 'rgba(245, 158, 11, 0.1)', padding: '20px', borderRadius: '12px', border: '1px solid rgba(245, 158, 11, 0.2)' }}>
                    <h3 style={{ color: '#fbbf24' }}>Pending LRs</h3>
                    <p style={{ fontSize: '2rem', fontWeight: 'bold', margin: '10px 0' }}>12</p>
                    <span style={{ fontSize: '0.8rem', color: '#fcd34d' }}>Action required</span>
                </div>
            </div>
        </div>
    );
};

export default DashboardHome;
