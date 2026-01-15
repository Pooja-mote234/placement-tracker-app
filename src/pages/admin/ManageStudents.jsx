import React, { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Table from '../../components/common/Table';
import SearchBar from '../../components/common/SearchBar';
import ErrorMessage from '../../components/common/ErrorMessage';
import { studentService } from '../../services/studentService';
import '../admin/ManageCompanies.css';

const ManageStudents = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [filterStatus, setFilterStatus] = useState('all');

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        let filtered = students;

        if (searchTerm) {
            filtered = filtered.filter(s =>
                s.personal_info?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                s.student_id?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (filterStatus !== 'all') {
            filtered = filtered.filter(s => s.placement_status === filterStatus);
        }

        setFilteredStudents(filtered);
    }, [students, searchTerm, filterStatus]);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const data = await studentService.getAllStudents();
            setStudents(data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (student, newStatus) => {
        try {
            await studentService.updatePlacementStatus(student.student_id, newStatus);
            fetchStudents();
        } catch (err) {
            setError(err.message);
        }
    };

    const columns = [
        { key: 'student_id', label: 'Student ID', sortable: true },
        {
            key: 'name',
            label: 'Name',
            sortable: true,
            render: (s) => s.personal_info?.full_name || 'N/A',
        },
        {
            key: 'department',
            label: 'Department',
            sortable: true,
            render: (s) => s.academic_info?.department || 'N/A',
        },
        {
            key: 'cgpa',
            label: 'CGPA',
            sortable: true,
            render: (s) => s.academic_info?.cgpa || 'N/A',
        },
        {
            key: 'graduation_year',
            label: 'Year',
            sortable: true,
            render: (s) => s.academic_info?.graduation_year || 'N/A',
        },
        {
            key: 'placement_status',
            label: 'Placement Status',
            render: (student) => (
                <select
                    value={student.placement_status}
                    onChange={(e) => handleStatusChange(student, e.target.value)}
                    className="status-select"
                >
                    <option value="Placed">Placed</option>
                    <option value="Not Placed">Not Placed</option>
                </select>
            ),
        },
    ];

    return (
        <>
            <Navbar />
            <div className="manage-container">
                <div className="manage-header">
                    <div>
                        <h1>Manage Students</h1>
                        <p>Update student placement status</p>
                    </div>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} />}

                <div className="manage-controls" style={{ display: 'flex', gap: '20px', marginBottom: '24px' }}>
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search students..."
                    />
                    <div className="filter-group">
                        <label>Filter by Status:</label>
                        <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
                            <option value="all">All Students</option>
                            <option value="Placed">Placed</option>
                            <option value="Not Placed">Not Placed</option>
                        </select>
                    </div>
                </div>

                <Table columns={columns} data={filteredStudents} loading={loading} />
            </div>
        </>
    );
};

export default ManageStudents;
