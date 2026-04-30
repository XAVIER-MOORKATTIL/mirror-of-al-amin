import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Evaluator from './Evaluator';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Default route redirects to a test of Xavier's sincerity */}
        <Route path="/" element={<Navigate to="/evaluate/Xavier-Genius-001" />} />
        
        {/* The dynamic route required for useParams functionality */}
        <Route path="/evaluate/:subjectId" element={<Evaluator />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;