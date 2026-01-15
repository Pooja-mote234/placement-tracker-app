import apiClient from '../config/api';

export const authService = {
    // Mock login since API endpoint returns 404
    login: async (email, password, role) => {
        try {
            // Simulate API call
            // In production, this would be: const response = await apiClient.post('/auth/login', { email, password });

            // Mock response
            const mockUser = {
                id: role === 'admin' ? 'ADMIN001' : 'STU10001',
                email,
                role,
                name: role === 'admin' ? 'Admin User' : 'Student User',
            };

            const mockToken = `mock_token_${Date.now()}`;

            localStorage.setItem('authToken', mockToken);
            localStorage.setItem('user', JSON.stringify(mockUser));

            return { user: mockUser, token: mockToken };
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Login failed');
        }
    },

    register: async (userData) => {
        try {
            const response = await apiClient.post('/students', userData);
            return response.data;
        } catch (error) {
            throw new Error(error.response?.data?.message || 'Registration failed');
        }
    },

    logout: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
    },

    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    },

    isAuthenticated: () => {
        return !!localStorage.getItem('authToken');
    },
};
