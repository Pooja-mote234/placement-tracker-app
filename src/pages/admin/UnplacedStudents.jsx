import React, { useState, useEffect } from 'react';
import Navbar from '../../components/common/Navbar';
import Table from '../../components/common/Table';
import SearchBar from '../../components/common/SearchBar';
import ErrorMessage from '../../components/common/ErrorMessage';
import { studentService } from '../../services/studentService';
import '../admin/ManageCompanies.css';

const UnplacedStudents = () => {
    const [students, setStudents] = useState([]);
    const [filteredStudents, setFilteredStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        fetchStudents();
    }, []);

    useEffect(() => {
        const filtered = students.filter(s =>
            s.personal_info?.full_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
            s.student_id?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredStudents(filtered);
    }, [students, searchTerm]);

    const fetchStudents = async () => {
        try {
            setLoading(true);
            const data = await studentService.getAllStudents();
            const unplaced = (data || []).filter(s => s.placement_status === 'Not Placed');
            setStudents(unplaced);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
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
    ];

    return (
        <>
            <Navbar />
            <div className="manage-container">
                <div className="manage-header">
                    <div>
                        <h1>Unplaced Students</h1>
                        <p>List of all unplaced students</p>
                    </div>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} />}

                <div className="manage-controls">
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search students..."
                    />
                </div>

                <Table columns={columns} data={filteredStudents} loading={loading} />
            </div>
        </>
    );
};

export default UnplacedStudents;
