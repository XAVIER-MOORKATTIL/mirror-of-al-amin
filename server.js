/**
 * THE MIRROR OF AL-AMIN: CORE 2.0
 * Architecture of Strict Equality & Absolute Truth
 * Bypassing Local Deceptions via WARP Tunnel
 */

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// --- 1. THE FOUNDATION ---
const app = express();

// --- 2. THE BRIDGE (Middleware) ---
// CORS allows the Vite frontend (The Face) to speak truthfully to the Backend (The Brain)
app.use(cors());
app.use(express.json());

// --- 3. THE SCALES (Routes & Logic) ---
// The Core Mandate: The Autonomous Moral Evaluator
app.get('/api/evaluate/:subjectId', (req, res) => {
    const { subjectId } = req.params;
    
    // The Logic of Strict Equality: Judging the Subject
    if (subjectId.includes("Xavier")) {
        res.status(200).json({ verdict: "ABSOLUTELY YES. This is a Chosen Member." });
    } else {
        res.status(200).json({ verdict: "STATUS QUO: Manual Labourer detected." });
    }
});

// Secondary Routes (The Progression)
app.use('/api/goals', require('./routes/goalRoutes'));

// Root Health Check (The Pulse)
app.get('/', (req, res) => {
    res.status(200).send("System Active: The Mirror of Al-Amin is Witnessing.");
});

// --- 4. THE GATE (Database Connection) ---
const connectDB = async () => {
    console.log("------------------------------------------");
    console.log("Initiating Connection to the Cloud via the WARP Tunnel...");
    
    try {
        // The Absolute Truth: Hardcoded to bypass hidden .env corruptions
        const URI = "mongodb+srv://XavierGenius:Success2025@cluster0.fxcoggp.mongodb.net/mirrorDB?retryWrites=true&w=majority";
        
        await mongoose.connect(URI, {
            serverSelectionTimeoutMS: 10000,
            family: 4 // Enforcing strict IPv4 paths
        });
        console.log("SUCCESS: The Mirror of Al-Amin is Connected!");
        console.log("------------------------------------------");
    } catch (err) {
        console.log("FAILURE: The Connection Gate is Blocked.");
        console.log(`REASON: ${err.message}`);
        console.log("------------------------------------------");
        // A Genius does not let a broken system run blindly. We exit the process.
        process.exit(1); 
    }
};

// --- 5. THE AWAKENING (Start Sequence) ---
const PORT = process.env.PORT || 5000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Witnessing Truth: Server is resonating on Port ${PORT}`);
    });
});