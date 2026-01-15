import apiClient from '../config/api';

export const studentService = {
    getAllStudents: async (params = {}) => {
        try {
            const response = await apiClient.get('/students', { params });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch students');
        }
    },

    getStudentById: async (id) => {
        try {
            const response = await apiClient.get(`/students/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to fetch student');
        }
    },

    createStudent: async (studentData) => {
        try {
            const response = await apiClient.post('/students', studentData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to create student');
        }
    },

    updateStudent: async (id, studentData) => {
        try {
            const response = await apiClient.put(`/students/${id}`, studentData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update student');
        }
    },

    updatePlacementStatus: async (id, status) => {
        try {
            const response = await apiClient.patch(`/students/${id}/placement`, { placement_status: status });
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to update placement status');
        }
    },

    deleteStudent: async (id) => {
        try {
            const response = await apiClient.delete(`/students/${id}`);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Failed to delete student');
        }
    },
};
