import React from 'react';
import { useParams, Link } from 'react-router-dom';

const ProjectDetail = ({ projects }) => {
    // 1. Get the ID from the URL
    const { id } = useParams();
    
    // 2. SAFETY CHECK: (Fixes "Cannot read properties of undefined")
    // If the data hasn't loaded yet, show a loading message instead of crashing.
    if (!projects || projects.length === 0) {
        return (
            <main>
                <div className="content-box">
                    <h2>Loading Project...</h2>
                    <p>Fetching data from the database.</p>
                    <Link to="/">← Back to List</Link>
                </div>
            </main>
        );
    }

    // 3. FIND THE PROJECT
    // Updated to use '_id' (MongoDB format) instead of 'id'.
    // Removed parseInt() because MongoDB IDs are strings.
    const project = projects.find(p => p._id === id);

    if (!project) {
        return (
            <main>
                <div className="content-box">
                    <h2>Project not found!</h2>
                    <Link to="/">← Back to Dev Logs</Link>
                </div>
            </main>
        );
    }

    return (
        <main>
            <article className="content-box">
                <h2>{project.title}</h2>
                <div style={{ marginBottom: '1rem' }}>
                    <span style={{ 
                        background: 'var(--responsibility-blue)', 
                        color: 'white', 
                        padding: '5px 10px', 
                        borderRadius: '5px' 
                    }}>
                        {project.status}
                    </span>
                    {/* Optional: Add date if your DB has it */}
                    {project.date && <span style={{ marginLeft: '10px', color: '#666' }}>{new Date(project.date).toLocaleDateString()}</span>}
                </div>
                <hr />
                
                <section>
                    <h3>Description</h3>
                    <p>{project.description}</p>
                </section>
                
                <br />
                <Link to="/" style={{ fontWeight: 'bold', color: 'var(--primary-color)' }}>
                    ← Back to Dev Logs
                </Link>
            </article>
        </main>
    );
};

export default ProjectDetail;