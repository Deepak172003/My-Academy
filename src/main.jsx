import React from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import './index.css';

const route = new URLSearchParams(window.location.search);
const redirectPath = route.get('p');
if (redirectPath) {
  const search = route.get('q') || '';
  const hash = route.get('h') || '';
  window.history.replaceState(null, '', `${import.meta.env.BASE_URL}${redirectPath}${search}${hash}`);
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter basename={import.meta.env.BASE_URL}><AuthProvider><App /></AuthProvider></BrowserRouter>
);
