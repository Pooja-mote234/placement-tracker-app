import React, { useState, useEffect } from 'react';
import { FiBriefcase, FiMapPin } from 'react-icons/fi';
import Navbar from '../../components/common/Navbar';
import Card from '../../components/common/Card';
import SearchBar from '../../components/common/SearchBar';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import ErrorMessage from '../../components/common/ErrorMessage';
import Pagination from '../../components/common/Pagination';
import { companyService } from '../../services/companyService';
import './Companies.css';

const Companies = () => {
    const [companies, setCompanies] = useState([]);
    const [filteredCompanies, setFilteredCompanies] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedIndustry, setSelectedIndustry] = useState('all');
    const [currentPage, setCurrentPage] = useState(1);
    const [pageSize, setPageSize] = useState(12);

    useEffect(() => {
        fetchCompanies();
    }, []);

    useEffect(() => {
        filterCompanies();
    }, [companies, searchTerm, selectedIndustry]);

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

    const filterCompanies = () => {
        let filtered = companies;

        if (searchTerm) {
            filtered = filtered.filter(company =>
                company.name?.toLowerCase().includes(searchTerm.toLowerCase())
            );
        }

        if (selectedIndustry !== 'all') {
            filtered = filtered.filter(company =>
                company.industry?.toLowerCase() === selectedIndustry.toLowerCase()
            );
        }

        setFilteredCompanies(filtered);
        setCurrentPage(1);
    };

    const handleApply = (company) => {
        alert(`Application submitted to ${company.name}!`);
    };

    const industries = [...new Set(companies.map(c => c.industry).filter(Boolean))];

    const totalPages = Math.ceil(filteredCompanies.length / pageSize);
    const startIndex = (currentPage - 1) * pageSize;
    const paginatedCompanies = filteredCompanies.slice(startIndex, startIndex + pageSize);

    return (
        <>
            <Navbar />
            <div className="companies-container">
                <div className="companies-header">
                    <h1>Available Companies</h1>
                    <p>Browse and apply to companies hiring for placements</p>
                </div>

                {error && <ErrorMessage message={error} onClose={() => setError('')} retry={fetchCompanies} />}

                <div className="companies-filters">
                    <SearchBar
                        value={searchTerm}
                        onChange={setSearchTerm}
                        placeholder="Search companies..."
                    />

                    <div className="filter-group">
                        <label>Filter by Industry:</label>
                        <select value={selectedIndustry} onChange={(e) => setSelectedIndustry(e.target.value)}>
                            <option value="all">All Industries</option>
                            {industries.map((industry, index) => (
                                <option key={index} value={industry}>{industry}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {loading ? (
                    <LoadingSpinner fullPage />
                ) : (
                    <>
                        <div className="companies-grid">
                            {paginatedCompanies.map((company, index) => (
                                <Card key={index} className="company-card" hover>
                                    <div className="company-header">
                                        <div className="company-icon">
                                            {company.name?.charAt(0) || 'C'}
                                        </div>
                                        <div className="company-info">
                                            <h3>{company.name || 'Company Name'}</h3>
                                            <p className="company-id">{company.company_id || company.companie_id}</p>
                                        </div>
                                    </div>

                                    <div className="company-details">
                                        {company.industry && (
                                            <div className="detail-row">
                                                <FiBriefcase />
                                                <span>{company.industry}</span>
                                            </div>
                                        )}
                                        {company.location && (
                                            <div className="detail-row">
                                                <FiMapPin />
                                                <span>{company.location}</span>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        className="btn-apply"
                                        onClick={() => handleApply(company)}
                                    >
                                        Apply Now
                                    </button>
                                </Card>
                            ))}
                        </div>

                        {filteredCompanies.length === 0 && (
                            <div className="no-results">
                                <p>No companies found matching your criteria</p>
                            </div>
                        )}

                        {filteredCompanies.length > 0 && (
                            <Pagination
                                currentPage={currentPage}
                                totalPages={totalPages}
                                onPageChange={setCurrentPage}
                                pageSize={pageSize}
                                onPageSizeChange={setPageSize}
                                totalItems={filteredCompanies.length}
                            />
                        )}
                    </>
                )}
            </div>
        </>
    );
};

export default Companies;
