import React, { useState, useEffect } from 'react';
import { FiMail, FiCalendar, FiAward, FiBook, FiCheckCircle, FiXCircle } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { studentService } from '../../services/studentService';
import Navbar from '../../components/common/Navbar';
import Card from '../../components/common/Card';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import './Dashboard.css';

const StudentDashboard = () => {
    const { user } = useAuth();
    const [studentData, setStudentData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStudentData();
    }, []);

    const fetchStudentData = async () => {
        try {
            setLoading(true);
            // For demo, get first student from API
            const students = await studentService.getAllStudents();
            if (students && students.length > 0) {
                setStudentData(students[0]);
            }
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

    const isPlaced = studentData?.placement_status === 'Placed';

    return (
        <>
            <Navbar />
            <div className="dashboard-container">
                <div className="dashboard-header">
                    <h1>Student Dashboard</h1>
                    <p>Welcome back, {user?.name || 'Student'}!</p>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} retry={fetchStudentData} />}

                {studentData && (
                    <div className="dashboard-content">
                        {/* Profile Card */}
                        <Card className="profile-card">
                            <div className="profile-header">
                                <div className="profile-avatar">
                                    {studentData.personal_info?.profile_image ? (
                                        <img src={studentData.personal_info.profile_image} alt="Profile" />
                                    ) : (
                                        <div className="avatar-placeholder">
                                            {studentData.personal_info?.full_name?.charAt(0) || 'S'}
                                        </div>
                                    )}
                                </div>
                                <div className="profile-info">
                                    <h2>{studentData.personal_info?.full_name || 'Student Name'}</h2>
                                    <p className="student-id">{studentData.student_id}</p>
                                    <div className={`placement-badge ${isPlaced ? 'placed' : 'not-placed'}`}>
                                        {isPlaced ? <FiCheckCircle /> : <FiXCircle />}
                                        {studentData.placement_status}
                                    </div>
                                </div>
                            </div>

                            <div className="profile-details">
                                <div className="detail-item">
                                    <FiMail className="detail-icon" />
                                    <div>
                                        <span className="detail-label">Gender</span>
                                        <span className="detail-value">{studentData.personal_info?.gender || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="detail-item">
                                    <FiCalendar className="detail-icon" />
                                    <div>
                                        <span className="detail-label">Date of Birth</span>
                                        <span className="detail-value">{studentData.personal_info?.date_of_birth || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Academic Info */}
                        <Card className="academic-card">
                            <h3>Academic Information</h3>
                            <div className="academic-grid">
                                <div className="academic-item">
                                    <FiBook className="academic-icon" />
                                    <div>
                                        <span className="academic-label">Department</span>
                                        <span className="academic-value">{studentData.academic_info?.department || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="academic-item">
                                    <FiAward className="academic-icon" />
                                    <div>
                                        <span className="academic-label">Degree</span>
                                        <span className="academic-value">{studentData.academic_info?.degree || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="academic-item">
                                    <FiCalendar className="academic-icon" />
                                    <div>
                                        <span className="academic-label">Graduation Year</span>
                                        <span className="academic-value">{studentData.academic_info?.graduation_year || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="academic-item">
                                    <FiAward className="academic-icon" />
                                    <div>
                                        <span className="academic-label">CGPA</span>
                                        <span className="academic-value">{studentData.academic_info?.cgpa || 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="academic-item">
                                    <FiBook className="academic-icon" />
                                    <div>
                                        <span className="academic-label">Backlogs</span>
                                        <span className="academic-value">{studentData.academic_info?.backlogs ?? 'N/A'}</span>
                                    </div>
                                </div>
                                <div className="academic-item">
                                    <FiBook className="academic-icon" />
                                    <div>
                                        <span className="academic-label">College ID</span>
                                        <span className="academic-value">{studentData.academic_info?.college_id || 'N/A'}</span>
                                    </div>
                                </div>
                            </div>
                        </Card>

                        {/* Skills */}
                        <Card className="skills-card">
                            <h3>Skills</h3>
                            <div className="skills-section">
                                <div className="skill-category">
                                    <h4>Programming Languages</h4>
                                    <div className="skill-tags">
                                        {studentData.skills?.programming?.length > 0 ? (
                                            studentData.skills.programming.map((skill, index) => (
                                                <span key={index} className="skill-tag">{skill}</span>
                                            ))
                                        ) : (
                                            <span className="no-skills">No skills added</span>
                                        )}
                                    </div>
                                </div>
                                <div className="skill-category">
                                    <h4>Databases</h4>
                                    <div className="skill-tags">
                                        {studentData.skills?.databases?.length > 0 ? (
                                            studentData.skills.databases.map((skill, index) => (
                                                <span key={index} className="skill-tag">{skill}</span>
                                            ))
                                        ) : (
                                            <span className="no-skills">No skills added</span>
                                        )}
                                    </div>
                                </div>
                                <div className="skill-category">
                                    <h4>Tools</h4>
                                    <div className="skill-tags">
                                        {studentData.skills?.tools?.length > 0 ? (
                                            studentData.skills.tools.map((skill, index) => (
                                                <span key={index} className="skill-tag">{skill}</span>
                                            ))
                                        ) : (
                                            <span className="no-skills">No skills added</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </Card>
                    </div>
                )}
            </div>
        </>
    );
};

export default StudentDashboard;
