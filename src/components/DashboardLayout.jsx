import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import '../styles/Dashboard.css';

const DashboardLayout = () => (
    <div className="tp-shell">
        <Sidebar />
        <div className="tp-main">
            <Header />
            <main className="tp-page">
                <Outlet />
            </main>
        </div>
    </div>
);

export default DashboardLayout;
