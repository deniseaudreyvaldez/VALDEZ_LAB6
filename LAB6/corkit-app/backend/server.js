require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Import CORS
const ProjectLog = require('./models/ProjectLog');

const app = express();

// --- MIDDLEWARE ---
app.use(express.json());
app.use(cors()); // ENABLE CORS (Allows React to connect)

// --- DB CONNECTION ---
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Database Connected'))
    .catch((err) => console.error('❌ DB Connection Error:', err));

// --- ROUTES ---

// READ (GET)
app.get('/api/projects', async (req, res) => {
    try {
        const projects = await ProjectLog.find();
        res.status(200).json(projects);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// CREATE (POST)
app.post('/api/projects', async (req, res) => {
    try {
        const { title, description, status } = req.body;
        const newLog = new ProjectLog({ title, description, status });
        const savedLog = await newLog.save();
        res.status(201).json(savedLog);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// UPDATE (PATCH) - New!
app.patch('/api/projects/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updatedProject = await ProjectLog.findByIdAndUpdate(
            id, 
            req.body, 
            { new: true } // Return the updated version
        );
        res.status(200).json(updatedProject);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// DELETE (DELETE) - New!
app.delete('/api/projects/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await ProjectLog.findByIdAndDelete(id);
        res.status(204).send(); // 204 means "Success, no content returned"
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// --- START SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));