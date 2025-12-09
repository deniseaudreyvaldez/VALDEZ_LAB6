import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'; 
import './App.css';

// --- IMPORTS ---
// 1. Structural Components
import NavBar from './components/NavBar';
import Footer from './components/Footer';

// 2. Content Pages (FIXED: Now importing from 'components' folder)
import Home from './components/Home'; 
import Idea from './components/Idea';
import Team from './components/Team';

// 3. New CRUD App Components
import ProjectList from './components/ProjectList';
import ProjectDetail from './components/ProjectDetail';
import ProjectForm from './components/ProjectForm';

function App() {
  const [projects, setProjects] = useState([]); 
  const [darkMode, setDarkMode] = useState(false);

  // CHANGE THIS URL to your Render URL when you deploy!
  // For now, keep it as localhost to work on your laptop.
  const API_URL = 'http://localhost:5000/api/projects'; 

  // --- CRUD FUNCTIONS (The Engine) ---
  
  // 1. READ (Fetch Data)
  const fetchProjects = async () => {
    try {
        const response = await fetch(API_URL);
        const data = await response.json();
        setProjects(data); 
    } catch (error) {
        console.error("Error fetching data:", error);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // 2. CREATE (Add Data)
  const handleAddProject = async (newProject) => {
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newProject)
        });
        const savedProject = await response.json();
        setProjects(prev => [...prev, savedProject]);
    } catch (error) {
        console.error("Error adding project:", error);
    }
  };

  // 3. UPDATE (Change Status)
  const handleStatusChange = async (id, currentStatus) => {
    const newStatus = currentStatus === 'Completed' ? 'In Progress' : 'Completed';
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PATCH',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ status: newStatus })
        });
        const updatedProject = await response.json();
        setProjects(prev => prev.map(p => p._id === id ? updatedProject : p));
    } catch (error) {
        console.error("Error updating status:", error);
    }
  };

  // 4. DELETE (Remove Data)
  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this?")) return;
    try {
        await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        setProjects(prev => prev.filter(p => p._id !== id));
    } catch (error) {
        console.error("Error deleting project:", error);
    }
  };

  // --- THEME ---
  const toggleTheme = () => setDarkMode(!darkMode);

  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  return (
    <Router>
      <div className="container">
        {/* Navigation Bar */}
        <NavBar title="CorkIt" toggleTheme={toggleTheme} isDarkMode={darkMode} />

        <Routes>
            {/* --- ORIGINAL WEBSITE PAGES --- */}
            <Route path="/" element={<Home />} />
            <Route path="/idea" element={<Idea />} />
            <Route path="/team" element={<Team />} />

            {/* --- NEW BACKEND ASSIGNMENT (Dev Logs) --- */}
            <Route path="/logs" element={
                <>
                    <ProjectForm onAddProject={handleAddProject} />
                    <ProjectList 
                        projects={projects} 
                        onStatusChange={handleStatusChange} 
                        onDelete={handleDelete} 
                    />
                </>
            } />
            
            {/* --- DETAIL VIEW (Dynamic Route) --- */}
            <Route path="/project/:id" element={<ProjectDetail projects={projects} />} />
        </Routes>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;