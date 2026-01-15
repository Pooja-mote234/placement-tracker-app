import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiHome, FiBriefcase, FiUsers, FiLogOut, FiMenu, FiX, FiUserCheck, FiUserX } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
    const { user, logout, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    const studentLinks = [
        { to: '/student/dashboard', icon: <FiHome />, label: 'Dashboard' },
        { to: '/student/companies', icon: <FiBriefcase />, label: 'Companies' },
    ];

    const adminLinks = [
        { to: '/admin/dashboard', icon: <FiHome />, label: 'Dashboard' },
        { to: '/admin/companies', icon: <FiBriefcase />, label: 'Manage Companies' },
        { to: '/admin/students', icon: <FiUsers />, label: 'Manage Students' },
        { to: '/admin/placed', icon: <FiUserCheck />, label: 'Placed Students' },
        { to: '/admin/unplaced', icon: <FiUserX />, label: 'Unplaced Students' },
    ];

    const links = isAdmin ? adminLinks : studentLinks;

    return (
        <nav className="navbar">
            <div className="navbar-container">
                <div className="navbar-brand">
                    <div className="brand-logo">PT</div>
                    <span className="brand-name">Placement Tracker</span>
                </div>

                <div className={`navbar-links ${mobileMenuOpen ? 'mobile-open' : ''}`}>
                    {links.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className="nav-link"
                            onClick={() => setMobileMenuOpen(false)}
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </Link>
                    ))}
                </div>

                <div className="navbar-actions">
                    <div className="user-info">
                        <div className="user-avatar">
                            {user?.name?.charAt(0).toUpperCase() || 'U'}
                        </div>
                        <div className="user-details">
                            <span className="user-name">{user?.name || 'User'}</span>
                            <span className="user-role">{isAdmin ? 'Admin' : 'Student'}</span>
                        </div>
                    </div>
                    <button className="btn-logout" onClick={handleLogout}>
                        <FiLogOut />
                        <span>Logout</span>
                    </button>
                </div>

                <button
                    className="mobile-menu-toggle"
                    onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                >
                    {mobileMenuOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
