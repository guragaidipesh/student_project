import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { createStudent, getStudent, updateStudent } from '../api';

const StudentForm = () => {
    const [formData, setFormData] = useState({
        first_name: '',
        last_name: '',
        email: '',
        enrollment_number: '',
        course: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const { id } = useParams();
    const navigate = useNavigate();
    const isEditMode = Boolean(id);

    useEffect(() => {
        const fetchStudent = async () => {
            try {
                const response = await getStudent(id);
                setFormData(response.data);
            } catch (err) {
                console.error('Error fetching student:', err);
                setError('Failed to load student data.');
            }
        };

        if (isEditMode) {
            fetchStudent();
        }
    }, [id, isEditMode]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            if (isEditMode) {
                await updateStudent(id, formData);
            } else {
                await createStudent(formData);
            }
            navigate('/');
        } catch (err) {
            console.error('Error saving student:', err);
            // DRF returns errors usually as an object with field names as keys
            let errorMsg = 'Failed to save student.';
            if (err.response?.data) {
                if (typeof err.response.data === 'object') {
                    errorMsg = Object.entries(err.response.data).map(([key, val]) => `${key}: ${val}`).join(' | ');
                } else {
                    errorMsg = JSON.stringify(err.response.data);
                }
            }
            setError(errorMsg);
            setLoading(false);
        }
    };

    return (
        <div className="form-container animate-fade-in">
            <div className="student-list-header">
                <h2>{isEditMode ? 'Edit Student' : 'Add New Student'}</h2>
                <Link to="/" className="btn btn-secondary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
                    Back to List
                </Link>
            </div>

            <div className="glass-card">
                {error && (
                    <div style={{ backgroundColor: 'rgba(248, 81, 73, 0.1)', color: 'var(--danger-color)', padding: '12px', borderRadius: '8px', marginBottom: '20px', border: '1px solid var(--danger-color)' }}>
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="first_name">First Name</label>
                        <input type="text" id="first_name" name="first_name" className="form-control" value={formData.first_name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="last_name">Last Name</label>
                        <input type="text" id="last_name" name="last_name" className="form-control" value={formData.last_name} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email Address</label>
                        <input type="email" id="email" name="email" className="form-control" value={formData.email} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="enrollment_number">Enrollment Number</label>
                        <input type="text" id="enrollment_number" name="enrollment_number" className="form-control" value={formData.enrollment_number} onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label htmlFor="course">Course</label>
                        <input type="text" id="course" name="course" className="form-control" value={formData.course} onChange={handleChange} required />
                    </div>

                    <div className="form-actions">
                        <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                            {loading ? 'Saving...' : (isEditMode ? 'Update Student' : 'Add Student')}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default StudentForm;
