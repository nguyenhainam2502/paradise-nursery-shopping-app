import React from 'react';
import { Link } from 'react-router-dom';
import '../App.css';

function AboutUs() {
    return (
        <div className="about-us-container">
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="navbar-container">
                    <Link to="/" className="navbar-logo">🌿 Paradise Nursery</Link>
                    <ul className="navbar-links">
                        <li><Link to="/" className="navbar-link">Home</Link></li>
                        <li><Link to="/products" className="navbar-link">Plants</Link></li>
                        <li><Link to="/about" className="navbar-link">About</Link></li>
                        <li><Link to="/cart" className="navbar-link">Cart</Link></li>
                    </ul>
                </div>
            </nav>

            {/* About Content */}
            <div className="container">
                <div className="about-content">
                    <h1 style={{ color: 'var(--primary-green)', textAlign: 'center' }}>About Paradise Nursery</h1>

                    <p>
                        Welcome to <strong>Paradise Nursery</strong>, your premier destination for beautiful,
                        high-quality houseplants that bring life and freshness to any space. Since our founding,
                        we have been dedicated to providing plant enthusiasts with the finest selection of indoor
                        plants, succulents, and air-purifying varieties.
                    </p>

                    <h2>Our Mission</h2>
                    <p>
                        At Paradise Nursery, our mission is to make greenery accessible to everyone. We believe
                        that plants have the power to transform living spaces, improve air quality, and enhance
                        overall well-being. Whether you're a seasoned plant parent or just starting your green
                        journey, we're here to help you find the perfect plants for your home or office.
                    </p>

                    <h2>What We Offer</h2>
                    <p>
                        Our carefully curated collection includes:
                    </p>
                    <ul style={{ color: 'var(--text-muted)', lineHeight: '1.8', marginLeft: '2rem' }}>
                        <li><strong>Indoor Plants:</strong> Classic favorites that thrive in indoor environments</li>
                        <li><strong>Succulents & Cacti:</strong> Low-maintenance beauties perfect for busy lifestyles</li>
                        <li><strong>Air Purifying Plants:</strong> Natural air filters that improve your home's atmosphere</li>
                    </ul>

                    <h2>Our Commitment</h2>
                    <p>
                        We are committed to sustainable practices and ensuring that every plant we offer is healthy,
                        vibrant, and ready to thrive in its new home. Our team of plant experts is always available
                        to provide care tips and guidance to help your plants flourish.
                    </p>

                    <h2>Contact Us</h2>
                    <p>
                        Have questions or need help choosing the right plant? We'd love to hear from you!
                    </p>
                    <ul style={{ color: 'var(--text-muted)', lineHeight: '1.8', listStyle: 'none' }}>
                        <li>📧 Email: info@paradisenursery.com</li>
                        <li>📱 Phone: (555) 123-4567</li>
                        <li>📍 Address: 123 Green Street, Plant City, PC 12345</li>
                    </ul>

                    <p style={{ textAlign: 'center', marginTop: '2rem', fontStyle: 'italic', color: 'var(--primary-green)' }}>
                        Thank you for choosing Paradise Nursery. Let's grow together! 🌱
                    </p>
                </div>
            </div>
        </div>
    );
}

export default AboutUs;
