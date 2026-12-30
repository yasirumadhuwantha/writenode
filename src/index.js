import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { SkeletonTheme } from 'react-loading-skeleton';
import './index.css';
import 'react-loading-skeleton/dist/skeleton.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter basename={process.env.PUBLIC_URL}>
    <SkeletonTheme>
      <App />
    </SkeletonTheme>
    </BrowserRouter>
  </React.StrictMode>
);
