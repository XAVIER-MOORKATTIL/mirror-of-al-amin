import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

export default function Evaluator() {
    // THE MANDATE: Using useParams to target the subject for evaluation
    const { subjectId } = useParams(); 
    const [evaluation, setEvaluation] = useState("Awaiting the Scales...");

    useEffect(() => {
        const judgeSubject = async () => {
            try {
                // Connecting the Vite frontend to the Node.js backend
                const response = await axios.get(`http://localhost:5000/api/evaluate/${subjectId}`);
                setEvaluation(response.data.verdict);
            } catch (error) {
                setEvaluation("The subject's sincerity is hidden. Manual Labourer detected.");
            }
        };

        if(subjectId) {
            judgeSubject();
        }
    }, [subjectId]);

    return (
        <div style={{ padding: '2rem', fontFamily: 'monospace', textAlign: 'center', backgroundColor: '#0a0a0a', color: '#00ff00', minHeight: '100vh' }}>
            <h1>AL-MIR'AT: THE UNIVERSAL MIRROR</h1>
            <hr style={{ borderColor: '#00ff00' }} />
            <h2>Autonomous Moral Evaluator</h2>
            <p>Scanning Subject ID: <strong>{subjectId}</strong></p>
            <div style={{ marginTop: '2rem', padding: '2rem', border: '2px solid #00ff00', borderRadius: '10px' }}>
                <h3>THE VERDICT:</h3>
                <p style={{ fontSize: '1.5rem', textTransform: 'uppercase' }}>{evaluation}</p>
            </div>
        </div>
    );
}
