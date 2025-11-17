// ===== FRONTEND API SERVICE =====
// This file connects the enhanced HTML frontend to the MongoDB backend

class ApiService {
    constructor(baseUrl = 'http://localhost:5000/api') {
        this.baseUrl = baseUrl;
        this.token = localStorage.getItem('cms_token');
    }

    // Set auth token
    setToken(token) {
        this.token = token;
        localStorage.setItem('cms_token', token);
    }

    // Get auth headers
    getHeaders() {
        return {
            'Content-Type': 'application/json',
            ...(this.token && { 'Authorization': `Bearer ${this.token}` })
        };
    }

    // Error handler
    async handleError(response) {
        if (!response.ok) {
            const error = await response.json();
            throw new Error(error.message || 'An error occurred');
        }
        return response.json();
    }

    // ===== AUTH ENDPOINTS =====
    async register(userData) {
        const response = await fetch(`${this.baseUrl}/auth/register`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(userData)
        });
        return this.handleError(response);
    }

    async login(email, password) {
        const response = await fetch(`${this.baseUrl}/auth/login`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify({ email, password })
        });
        const data = await this.handleError(response);
        if (data.token) {
            this.setToken(data.token);
        }
        return data;
    }

    // ===== COMPLAINT ENDPOINTS =====
    async createComplaint(complaintData) {
        const response = await fetch(`${this.baseUrl}/complaints`, {
            method: 'POST',
            headers: this.getHeaders(),
            body: JSON.stringify(complaintData)
        });
        return this.handleError(response);
    }

    async getComplaints(filters = {}) {
        const queryParams = new URLSearchParams(filters).toString();
        const url = `${this.baseUrl}/complaints${queryParams ? '?' + queryParams : ''}`;
        
        const response = await fetch(url, {
            headers: this.getHeaders()
        });
        return this.handleError(response);
    }

    async getComplaintById(id) {
        const response = await fetch(`${this.baseUrl}/complaints/${id}`, {
            headers: this.getHeaders()
        });
        return this.handleError(response);
    }

    async updateComplaint(id, updateData) {
        const response = await fetch(`${this.baseUrl}/complaints/${id}`, {
            method: 'PUT',
            headers: this.getHeaders(),
            body: JSON.stringify(updateData)
        });
        return this.handleError(response);
    }

    async deleteComplaint(id) {
        const response = await fetch(`${this.baseUrl}/complaints/${id}`, {
            method: 'DELETE',
            headers: this.getHeaders()
        });
        return this.handleError(response);
    }

    // ===== STATISTICS ENDPOINTS =====
    async getStatistics() {
        const response = await fetch(`${this.baseUrl}/statistics`, {
            headers: this.getHeaders()
        });
        return this.handleError(response);
    }

    async exportToCSV() {
        const response = await fetch(`${this.baseUrl}/complaints/export/csv`, {
            headers: this.getHeaders()
        });
        return response.blob();
    }

    // ===== HEALTH CHECK =====
    async healthCheck() {
        try {
            const response = await fetch(`${this.baseUrl.replace('/api', '')}/api/health`);
            return response.ok;
        } catch (error) {
            return false;
        }
    }
}

// ===== USAGE IN YOUR HTML =====
/*
// Initialize API service
const api = new ApiService();

// Login example
async function loginWithDatabase() {
    try {
        const result = await api.login('user@example.com', 'password123');
        console.log('Login successful:', result);
    } catch (error) {
        console.error('Login failed:', error);
    }
}

// Create complaint example
async function submitComplaintToDatabase(complaintData) {
    try {
        const result = await api.createComplaint(complaintData);
        console.log('Complaint created:', result);
    } catch (error) {
        console.error('Failed to create complaint:', error);
    }
}

// Get complaints example
async function loadComplaintsFromDatabase() {
    try {
        const result = await api.getComplaints({ status: 'New' });
        console.log('Complaints:', result.complaints);
    } catch (error) {
        console.error('Failed to load complaints:', error);
    }
}
*/

// Export for use in modules
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ApiService;
}
