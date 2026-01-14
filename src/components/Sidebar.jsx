import React from 'react';
import { NavLink } from 'react-router-dom';

const Sidebar = () => {
    return (
        <aside className="sidebar">
            <div className="sidebar-logo">
                <i className="bi bi-truck-front-fill"></i>
                <span>TransportPro</span>
            </div>

            <ul className="sidebar-menu">
                <li className="menu-item">
                    <NavLink to="/dashboard/company/create" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                        <i className="bi bi-building-add"></i>
                        <span>Create Company</span>
                    </NavLink>
                </li>

                <li className="menu-item">
                    <div className="menu-link" style={{ cursor: 'default', opacity: 0.8 }}>
                        <i className="bi bi-people"></i>
                        <span>Employee & User</span>
                    </div>
                    <ul className="submenu">
                        <li className="menu-item">
                            <NavLink to="/dashboard/employee/create" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                                <i className="bi bi-person-plus"></i>
                                <span>Create Employee</span>
                            </NavLink>
                        </li>
                        <li className="menu-item">
                            <NavLink to="/dashboard/roles" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                                <i className="bi bi-shield-lock"></i>
                                <span>Role Permission</span>
                            </NavLink>
                        </li>
                    </ul>
                </li>

                <li className="menu-item">
                    <NavLink to="/dashboard/master" className={({ isActive }) => isActive ? 'menu-link active' : 'menu-link'}>
                        <i className="bi bi-database-gear"></i>
                        <span>Master</span>
                    </NavLink>
                </li>
            </ul>
        </aside>
    );
};

export default Sidebar;
