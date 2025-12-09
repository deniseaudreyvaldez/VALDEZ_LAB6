import React from 'react';
import { Link } from 'react-router-dom';

const ProjectList = ({ projects, onStatusChange, onDelete }) => {
    return (
        <main>
            {/* CLEANED: The 'background-burst' div is removed entirely */}

            <section className="content-box">
                <h2>Dev Logs</h2>
                <p>Track the progress of the CorkIt application development.</p>
                <hr style={{ margin: '1rem 0' }} />
                
                <div className="project-grid">
                    {projects.map((project) => (
                        <div key={project._id} className="project-card">
                            <h3>{project.title}</h3>
                            <p><strong>Status:</strong> 
                                <span style={{ 
                                    marginLeft: '10px',
                                    padding: '2px 8px',
                                    borderRadius: '4px',
                                    backgroundColor: project.status === 'Completed' ? '#d4edda' : '#fff3cd',
                                    color: project.status === 'Completed' ? '#155724' : '#856404',
                                    fontSize: '0.9em'
                                }}>
                                    {project.status}
                                </span>
                            </p>
                            <p>{project.description}</p>
                            
                            <div style={{ marginTop: '15px' }}>
                                {/* Link to Details */}
                                <Link to={`/project/${project._id}`} style={{ 
                                    marginRight: '15px', 
                                    textDecoration: 'underline', 
                                    color: 'var(--primary-color)',
                                    fontWeight: 'bold'
                                }}>
                                    View Details
                                </Link>

                                {/* Toggle Status Button */}
                                <button 
                                    onClick={() => onStatusChange(project._id, project.status)}
                                    style={{
                                        padding: '5px 10px',
                                        marginRight: '10px',
                                        backgroundColor: '#fff',
                                        border: '2px solid var(--dark-grey)',
                                        borderRadius: '4px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    {project.status === 'Completed' ? 'Undo' : 'Complete'}
                                </button>

                                {/* Delete Button */}
                                <button 
                                    onClick={() => onDelete(project._id)}
                                    style={{
                                        padding: '5px 10px',
                                        backgroundColor: '#dc3545', 
                                        color: 'white', 
                                        border: 'none',
                                        borderRadius: '4px',
                                        cursor: 'pointer'
                                    }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </main>
    );
};

export default ProjectList;