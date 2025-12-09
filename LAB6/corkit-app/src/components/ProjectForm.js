import React, { useState } from 'react';

const ProjectForm = ({ onAddProject }) => {
    // State to hold the input values as the user types
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [status, setStatus] = useState('Pending');

    // Function to handle form submission
    const handleSubmit = (e) => {
        e.preventDefault(); // Stop the page from reloading
        
        // validate that fields are not empty
        if(!title || !description) return;

        // Send the data back to the Parent (App.js)
        onAddProject({ title, description, status }); 
        
        // Clear the form after sending
        setTitle('');
        setDescription('');
        setStatus('Pending');
    };

    return (
        <form onSubmit={handleSubmit} className="content-box">
            <h3>Add New Log</h3>
            
            {/* Title Input */}
            <input 
                type="text" 
                placeholder="Project Title" 
                required 
                value={title} 
                onChange={(e) => setTitle(e.target.value)} 
                style={inputStyle}
            />

            {/* Description Input */}
            <textarea 
                placeholder="Description" 
                required 
                value={description} 
                onChange={(e) => setDescription(e.target.value)}
                style={textareaStyle}
            />

            {/* Status Dropdown */}
            <select 
                value={status} 
                onChange={(e) => setStatus(e.target.value)}
                style={inputStyle}
            >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
            </select>

            {/* Submit Button */}
            <button type="submit" style={buttonStyle}>
                Add Project
            </button>
        </form>
    );
};

// Simple internal styles to keep it looking clean
const inputStyle = {
    display: 'block',
    width: '100%',
    padding: '10px',
    marginBottom: '10px',
    borderRadius: '5px',
    border: '1px solid #ccc'
};

const textareaStyle = {
    ...inputStyle,
    minHeight: '80px',
    fontFamily: 'inherit'
};

const buttonStyle = {
    backgroundColor: '#E30C1C', // Matches your "Queens Crimson" theme
    color: 'white',
    padding: '10px 20px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: 'bold'
};

export default ProjectForm;