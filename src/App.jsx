import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Link } from 'react-router-dom';
import ProductList from './components/ProductList';
import CartItem from './components/CartItem';
import AboutUs from './components/AboutUs';
import './App.css';

function LandingPage() {
    return (
        <div className="landing-page">
            <div className="landing-content">
                <h1 className="landing-title">Welcome to Paradise Nursery</h1>
                <p className="landing-subtitle">
                    Transform your space with beautiful houseplants.
                    Discover our curated collection of indoor plants, succulents, and air purifiers.
                </p>
                <Link to="/products" className="landing-button btn">
                    Get Started
                </Link>
            </div>
        </div>
    );
}

function App() {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<LandingPage />} />
                <Route path="/products" element={<ProductList />} />
                <Route path="/cart" element={<CartItem />} />
                <Route path="/about" element={<AboutUs />} />
            </Routes>
        </Router>
    );
}

export default App;
