import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api/v1';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('access_token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email: string, password: string) =>
    api.post('/auth/login', new URLSearchParams({ username: email, password }), {
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
    }),
  register: (userData: any) => api.post('/auth/register', userData),
  getMe: () => api.get('/auth/me'),
};

// Labs API
export const labsAPI = {
  getAll: () => api.get('/labs/'),
  getById: (id: number) => api.get(`/labs/${id}`),
  create: (labData: any) => api.post('/labs/', labData),
  update: (id: number, labData: any) => api.put(`/labs/${id}`, labData),
  delete: (id: number) => api.delete(`/labs/${id}`),
};

// Hospitals API
export const hospitalsAPI = {
  getAll: (labId?: number) => api.get('/hospitals/', { params: { lab_id: labId } }),
  getById: (id: number) => api.get(`/hospitals/${id}`),
  create: (hospitalData: any) => api.post('/hospitals/', hospitalData),
  update: (id: number, hospitalData: any) => api.put(`/hospitals/${id}`, hospitalData),
  delete: (id: number) => api.delete(`/hospitals/${id}`),
};

// Patients API
export const patientsAPI = {
  getAll: (labId?: number, hospitalId?: number) => 
    api.get('/patients/', { params: { lab_id: labId, hospital_id: hospitalId } }),
  getById: (id: number) => api.get(`/patients/${id}`),
  create: (patientData: any) => api.post('/patients/', patientData),
  update: (id: number, patientData: any) => api.put(`/patients/${id}`, patientData),
  delete: (id: number) => api.delete(`/patients/${id}`),
};

// Reports API
export const reportsAPI = {
  getAll: (filters?: any) => api.get('/reports/', { params: filters }),
  getById: (id: number) => api.get(`/reports/${id}`),
  create: (reportData: any) => api.post('/reports/', reportData),
  update: (id: number, reportData: any) => api.put(`/reports/${id}`, reportData),
  uploadFile: (id: number, file: File) => {
    const formData = new FormData();
    formData.append('file', file);
    return api.post(`/reports/${id}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },
  getFiles: (id: number) => api.get(`/reports/${id}/files`),
};

// Tests API
export const testsAPI = {
  getMasterTests: () => api.get('/tests/master'),
  getLabTests: (labId: number) => api.get(`/tests/lab/${labId}`),
  addToLab: (labTestData: any) => api.post('/tests/lab', labTestData),
  updateLabTest: (id: number, labTestData: any) => api.put(`/tests/lab/${id}`, labTestData),
  removeFromLab: (id: number) => api.delete(`/tests/lab/${id}`),
};
