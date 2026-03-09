import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_URL}/api/students/`,
});

export const getStudents = () => api.get('');
export const getStudent = (id) => api.get(`${id}/`);
export const createStudent = (data) => api.post('', data);
export const updateStudent = (id, data) => api.put(`${id}/`, data);
export const deleteStudent = (id) => api.delete(`${id}/`);

export default api;
