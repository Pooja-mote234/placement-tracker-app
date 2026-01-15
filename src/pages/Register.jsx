import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { FiMail, FiLock, FiUser, FiBook, FiCalendar } from 'react-icons/fi';
import { useAuth } from '../contexts/AuthContext';
import ErrorMessage from '../components/common/ErrorMessage';
import LoadingSpinner from '../components/common/LoadingSpinner';
import './Register.css';

const Register = () => {
    const [formData, setFormData] = useState({
        full_name: '',
        email: '',
        password: '',
        gender: 'Male',
        date_of_birth: '',
        college_id: '',
        department: '',
        degree: 'B.Tech',
        graduation_year: new Date().getFullYear() + 1,
        cgpa: '',
        backlogs: 0,
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const { register } = useAuth();
    const navigate = useNavigate();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        // Validation
        if (!formData.full_name || !formData.email || !formData.password) {
            setError('Please fill in all required fields');
            return;
        }

        if (formData.cgpa && (formData.cgpa < 0 || formData.cgpa > 10)) {
            setError('CGPA must be between 0 and 10');
            return;
        }

        setLoading(true);
        try {
            const studentData = {
                personal_info: {
                    full_name: formData.full_name,
                    gender: formData.gender,
                    date_of_birth: formData.date_of_birth,
                },
                academic_info: {
                    college_id: formData.college_id,
                    department: formData.department,
                    degree: formData.degree,
                    graduation_year: parseInt(formData.graduation_year),
                    cgpa: parseFloat(formData.cgpa),
                    backlogs: parseInt(formData.backlogs),
                },
                skills: {
                    programming: [],
                    databases: [],
                    tools: [],
                },
            };

            await register(studentData);
            setSuccess(true);
            setTimeout(() => {
                navigate('/');
            }, 2000);
        } catch (err) {
            setError(err.message || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="register-container">
                <div className="register-card">
                    <div className="success-message">
                        <div className="success-icon">✓</div>
                        <h2>Registration Successful!</h2>
                        <p>Redirecting to login...</p>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="register-container">
            <div className="register-card">
                <div className="register-header">
                    <div className="register-logo">PT</div>
                    <h1>Student Registration</h1>
                    <p>Create your account to track placements</p>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} />}

                <form onSubmit={handleSubmit} className="register-form">
                    <div className="form-row">
                        <div className="form-group">
                            <label>Full Name *</label>
                            <div className="input-wrapper">
                                <FiUser className="input-icon" />
                                <input
                                    type="text"
                                    name="full_name"
                                    value={formData.full_name}
                                    onChange={handleChange}
                                    placeholder="Enter your full name"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Gender</label>
                            <select name="gender" value={formData.gender} onChange={handleChange}>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Email *</label>
                            <div className="input-wrapper">
                                <FiMail className="input-icon" />
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your.email@example.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Password *</label>
                            <div className="input-wrapper">
                                <FiLock className="input-icon" />
                                <input
                                    type="password"
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Create a password"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Date of Birth</label>
                            <input
                                type="date"
                                name="date_of_birth"
                                value={formData.date_of_birth}
                                onChange={handleChange}
                            />
                        </div>

                        <div className="form-group">
                            <label>College ID</label>
                            <input
                                type="text"
                                name="college_id"
                                value={formData.college_id}
                                onChange={handleChange}
                                placeholder="e.g., COL001"
                            />
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Department</label>
                            <select name="department" value={formData.department} onChange={handleChange}>
                                <option value="">Select Department</option>
                                <option value="CSE">Computer Science</option>
                                <option value="IT">Information Technology</option>
                                <option value="ECE">Electronics & Communication</option>
                                <option value="EEE">Electrical Engineering</option>
                                <option value="Mechanical">Mechanical Engineering</option>
                                <option value="Civil">Civil Engineering</option>
                            </select>
                        </div>

                        <div className="form-group">
                            <label>Degree</label>
                            <select name="degree" value={formData.degree} onChange={handleChange}>
                                <option value="B.Tech">B.Tech</option>
                                <option value="B.E">B.E</option>
                                <option value="M.Tech">M.Tech</option>
                                <option value="MCA">MCA</option>
                            </select>
                        </div>
                    </div>

                    <div className="form-row">
                        <div className="form-group">
                            <label>Graduation Year</label>
                            <input
                                type="number"
                                name="graduation_year"
                                value={formData.graduation_year}
                                onChange={handleChange}
                                min="2020"
                                max="2030"
                            />
                        </div>

                        <div className="form-group">
                            <label>CGPA</label>
                            <input
                                type="number"
                                step="0.01"
                                name="cgpa"
                                value={formData.cgpa}
                                onChange={handleChange}
                                placeholder="e.g., 8.5"
                                min="0"
                                max="10"
                            />
                        </div>

                        <div className="form-group">
                            <label>Backlogs</label>
                            <input
                                type="number"
                                name="backlogs"
                                value={formData.backlogs}
                                onChange={handleChange}
                                min="0"
                            />
                        </div>
                    </div>

                    <button type="submit" className="btn-register" disabled={loading}>
                        {loading ? <LoadingSpinner size="small" /> : 'Create Account'}
                    </button>
                </form>

                <div className="register-footer">
                    <p>Already have an account? <Link to="/">Sign In</Link></p>
                </div>
            </div>
        </div>
    );
};

export default Register;
