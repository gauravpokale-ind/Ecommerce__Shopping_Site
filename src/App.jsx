import React, { lazy, Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './app/Login';

const ProductList = lazy(() => import('./components/ProductList'));
const About = lazy(() => import('./extraComponents/About'));
const Contact = lazy(() => import('./extraComponents/Contact'));
const Help = lazy(() => import('./extraComponents/Help'));
const Cart = lazy(() => import('./components/Cart'));

function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

function AppContent() {
  const location = useLocation();

  return (
    <>
      {/* Hide navbar on login */}
      {location.pathname !== '/login' && location.pathname !== '/' && <Navbar />}

      <Suspense fallback={<div>Loading...</div>}>
        <Routes>
          <Route path="/" element={<Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/productlist" element={<ProductList />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
