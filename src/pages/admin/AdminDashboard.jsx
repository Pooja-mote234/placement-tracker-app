import React, { useState, useEffect } from 'react';
import { FiUsers, FiBriefcase, FiUserCheck, FiUserX } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import Navbar from '../../components/common/Navbar';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import { studentService } from '../../services/studentService';
import { companyService } from '../../services/companyService';
import './AdminDashboard.css';

const AdminDashboard = () => {
    const [stats, setStats] = useState({
        totalStudents: 0,
        placedStudents: 0,
        unplacedStudents: 0,
        totalCompanies: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            setLoading(true);
            const [students, companies] = await Promise.all([
                studentService.getAllStudents(),
                companyService.getAllCompanies(),
            ]);

            const placed = students.filter(s => s.placement_status === 'Placed').length;
            const unplaced = students.filter(s => s.placement_status === 'Not Placed').length;

            setStats({
                totalStudents: students.length,
                placedStudents: placed,
                unplacedStudents: unplaced,
                totalCompanies: companies.length,
            });
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <>
                <Navbar />
                <LoadingSpinner fullPage />
            </>
        );
    }

    const statCards = [
        {
            title: 'Total Students',
            value: stats.totalStudents,
            icon: <FiUsers />,
            color: '#667eea',
            link: '/admin/students',
        },
        {
            title: 'Placed Students',
            value: stats.placedStudents,
            icon: <FiUserCheck />,
            color: '#10b981',
            link: '/admin/placed',
        },
        {
            title: 'Unplaced Students',
            value: stats.unplacedStudents,
            icon: <FiUserX />,
            color: '#ef4444',
            link: '/admin/unplaced',
        },
        {
            title: 'Total Companies',
            value: stats.totalCompanies,
            icon: <FiBriefcase />,
            color: '#f59e0b',
            link: '/admin/companies',
        },
    ];

    return (
        <>
            <Navbar />
            <div className="admin-dashboard-container">
                <div className="admin-dashboard-header">
                    <h1>Admin Dashboard</h1>
                    <p>Manage placements, students, and companies</p>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} retry={fetchStats} />}

                <div className="stats-grid">
                    {statCards.map((stat, index) => (
                        <Link to={stat.link} key={index} style={{ textDecoration: 'none' }}>
                            <Card className="stat-card" hover>
                                <div className="stat-icon" style={{ background: stat.color }}>
                                    {stat.icon}
                                </div>
                                <div className="stat-info">
                                    <h3>{stat.title}</h3>
                                    <p className="stat-value">{stat.value}</p>
                                </div>
                            </Card>
                        </Link>
                    ))}
                </div>

                <div className="quick-actions">
                    <h2>Quick Actions</h2>
                    <div className="actions-grid">
                        <Link to="/admin/companies">
                            <Card className="action-card" hover>
                                <FiBriefcase className="action-icon" />
                                <h3>Manage Companies</h3>
                                <p>Add, edit, or remove companies</p>
                            </Card>
                        </Link>
                        <Link to="/admin/students">
                            <Card className="action-card" hover>
                                <FiUsers className="action-icon" />
                                <h3>Manage Students</h3>
                                <p>Update student placement status</p>
                            </Card>
                        </Link>
                        <Link to="/admin/placed">
                            <Card className="action-card" hover>
                                <FiUserCheck className="action-icon" />
                                <h3>View Placed Students</h3>
                                <p>See all placed students</p>
                            </Card>
                        </Link>
                        <Link to="/admin/unplaced">
                            <Card className="action-card" hover>
                                <FiUserX className="action-icon" />
                                <h3>View Unplaced Students</h3>
                                <p>See all unplaced students</p>
                            </Card>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
};

export default AdminDashboard;
