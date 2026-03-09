import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getStudents, deleteStudent } from '../api';

const StudentList = () => {
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await getStudents();
                setStudents(response.data);
                setLoading(false);
            } catch (error) {
                console.error('Error fetching students:', error);
                setLoading(false);
            }
        };

        fetchStudents();
    }, []);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await deleteStudent(id);
                setStudents(students.filter(student => student.id !== id));
            } catch (error) {
                console.error('Error deleting student:', error);
            }
        }
    };

    if (loading) return <div className="loading" style={{ textAlign: 'center', marginTop: '40px' }}>Loading students...</div>;

    return (
        <div className="student-list animate-fade-in">
            <div className="student-list-header">
                <h2>Enrolled Students</h2>
                <Link to="/add" className="btn btn-primary">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                    Add New Student
                </Link>
            </div>

            {students.length === 0 ? (
                <div className="glass-card animate-fade-in" style={{ textAlign: 'center', padding: '40px' }}>
                    <h3>No students found</h3>
                    <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>Get started by adding a new student record.</p>
                </div>
            ) : (
                <div className="students-grid">
                    {students.map((student, index) => (
                        <div key={student.id} className="glass-card student-card animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                            <div className="student-card-header">
                                <h3>{student.first_name} {student.last_name}</h3>
                                <p>{student.course}</p>
                            </div>

                            <div className="student-details">
                                <div className="detail-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>
                                    {student.email}
                                </div>
                                <div className="detail-item">
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
                                    {student.enrollment_number}
                                </div>
                            </div>

                            <div className="student-actions">
                                <Link to={`/edit/${student.id}`} className="btn btn-secondary" style={{ flex: 1 }}>Edit</Link>
                                <button onClick={() => handleDelete(student.id)} className="btn btn-danger" style={{ flex: 1 }}>Delete</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default StudentList;
