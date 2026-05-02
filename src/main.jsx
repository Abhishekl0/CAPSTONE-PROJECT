import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { StudyPlanProvider } from './context/StudyPlanContext.jsx';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <StudyPlanProvider>
        <App />
      </StudyPlanProvider>
    </BrowserRouter>
  </React.StrictMode>
);
