import apiClient from '../config/api';

export const companyService = {
    getAllCompanies: async (params = {}) => {
        try {
            const response = await apiClient.get('/companies', { params });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch companies');
        }
    },

    getCompanyById: async (id) => {
        try {
            const response = await apiClient.get(`/companies/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch company');
        }
    },

    createCompany: async (companyData) => {
        try {
            const response = await apiClient.post('/companies', companyData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create company');
        }
    },

    updateCompany: async (id, companyData) => {
        try {
            const response = await apiClient.put(`/companies/${id}`, companyData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update company');
        }
    },

    deleteCompany: async (id) => {
        try {
            const response = await apiClient.delete(`/companies/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete company');
        }
    },
};
