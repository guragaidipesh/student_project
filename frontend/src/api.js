import axios from 'axios';

const API_URL = 'http://localhost:8000/api/students/';

const api = axios.create({
  baseURL: API_URL,
});

export const getStudents = () => api.get('/');
export const getStudent = (id) => api.get(`${id}/`);
export const createStudent = (data) => api.post('/', data);
export const updateStudent = (id, data) => api.put(`${id}/`, data);
export const deleteStudent = (id) => api.delete(`${id}/`);

export default api;
