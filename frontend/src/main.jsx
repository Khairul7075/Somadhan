import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client' 
import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap/dist/js/bootstrap.bundle.min.js';



import './index.css'
import App from './App.jsx'
import axios from 'axios'

// attach token if present
const token = localStorage.getItem('access_token');
if (token) axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
