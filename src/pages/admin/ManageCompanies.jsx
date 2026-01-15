import React, { useState, useEffect } from 'react';
import { FiPlus, FiEdit2, FiTrash2 } from 'react-icons/fi';
import Navbar from '../../components/common/Navbar';
import Table from '../../components/common/Table';
import Modal from '../../components/common/Modal';
import SearchBar from '../../components/common/SearchBar';
import ErrorMessage from '../../components/common/ErrorMessage';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { companyService } from '../../services/companyService';
import './ManageCompanies.css';

const ManageCompanies = () => {
    const [companies, setCompanies] = useState([]);
    const [filteredCompanies, setFilteredCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingCompany, setEditingCompany] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        industry: '',
        location: '',
    });

    useEffect(() => {
        fetchCompanies();
    }, []);

    useEffect(() => {
        const filtered = companies.filter(c =>
            c.name?.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredCompanies(filtered);
    }, [companies, searchTerm]);

    const fetchCompanies = async () => {
        try {
            setLoading(true);
            const data = await companyService.getAllCompanies();
            setCompanies(data || []);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAdd = () => {
        setEditingCompany(null);
        setFormData({ name: '', industry: '', location: '' });
        setIsModalOpen(true);
    };

    const handleEdit = (company) => {
        setEditingCompany(company);
        setFormData({
            name: company.name || '',
            industry: company.industry || '',
            location: company.location || '',
        });
        setIsModalOpen(true);
    };

    const handleDelete = async (company) => {
        if (!window.confirm(`Delete ${company.name}?`)) return;

        try {
            await companyService.deleteCompany(company.company_id || company.companie_id);
            fetchCompanies();
        } catch (err) {
            setError(err.message);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (editingCompany) {
                await companyService.updateCompany(editingCompany.company_id || editingCompany.companie_id, formData);
            } else {
                await companyService.createCompany(formData);
            }
            setIsModalOpen(false);
            fetchCompanies();
        } catch (err) {
            setError(err.message);
        }
    };

    const columns = [
        { key: 'company_id', label: 'Company ID', sortable: true },
        { key: 'name', label: 'Name', sortable: true },
        { key: 'industry', label: 'Industry', sortable: true },
        { key: 'location', label: 'Location', sortable: false },
        {
            key: 'actions',
            label: 'Actions',
            render: (company) => (
                <div className="action-buttons">
                    <button className="btn-edit" onClick={() => handleEdit(company)}>
                        <FiEdit2 /> Edit
                    </button>
                    <button className="btn-delete" onClick={() => handleDelete(company)}>
                        <FiTrash2 /> Delete
                    </button>
                </div>
            ),
        },
    ];

    return (
        <>
            <Navbar />
            <div className="manage-container">
                <div className="manage-header">
                    <div>
                        <h1>Manage Companies</h1>
                        <p>Add, edit, or remove companies</p>
                    </div>
                    <button className="btn-add" onClick={handleAdd}>
                        <FiPlus /> Add Company
                    </button>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} />}

                <div className="manage-controls">
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search companies..."
                    />
                </div>

                <Table columns={columns} data={filteredCompanies} loading={loading} />

                <Modal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    title={editingCompany ? 'Edit Company' : 'Add New Company'}
                >
                    <form onSubmit={handleSubmit} className="company-form">
                        <div className="form-group">
                            <label>Company Name *</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Industry *</label>
                            <input
                                type="text"
                                value={formData.industry}
                                onChange={(e) => setFormData({ ...formData, industry: e.target.value })}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Location</label>
                            <input
                                type="text"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                        <button type="submit" className="btn-submit">
                            {editingCompany ? 'Update Company' : 'Add Company'}
                        </button>
                    </form>
                </Modal>
            </div>
        </>
    );
};

export default ManageCompanies;
