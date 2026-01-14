import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { addItem } from '../redux/CartSlice';
import '../App.css';

// Plant Data - 6+ plants per category across 3 categories
const plantsData = {
    indoor: [
        {
            id: 1,
            name: 'Monstera Deliciosa',
            description: 'Large, glossy leaves with natural leaf holes. Perfect statement plant.',
            price: 45,
            image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&h=400&fit=crop'
        },
        {
            id: 2,
            name: 'Fiddle Leaf Fig',
            description: 'Dramatic, violin-shaped leaves. A designer favorite.',
            price: 65,
            image: 'https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=400&h=400&fit=crop'
        },
        {
            id: 3,
            name: 'Rubber Plant',
            description: 'Thick, glossy burgundy leaves. Low maintenance beauty.',
            price: 35,
            image: 'https://images.unsplash.com/photo-1632207691143-643e2753a30a?w=400&h=400&fit=crop'
        },
        {
            id: 4,
            name: 'Bird of Paradise',
            description: 'Tropical vibes with large paddle-shaped leaves.',
            price: 55,
            image: 'https://images.unsplash.com/photo-1597351978129-5d0cf31ea9f0?w=400&h=400&fit=crop'
        },
        {
            id: 5,
            name: 'Chinese Money Plant',
            description: 'Charming coin-shaped leaves on delicate stems.',
            price: 28,
            image: 'https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=400&h=400&fit=crop'
        },
        {
            id: 6,
            name: 'ZZ Plant',
            description: 'Nearly indestructible with shiny, waxy leaves.',
            price: 38,
            image: 'https://images.unsplash.com/photo-1632207691143-643e2753a30a?w=400&h=400&fit=crop'
        }
    ],
    succulents: [
        {
            id: 7,
            name: 'Echeveria Elegans',
            description: 'Rosette-forming succulent with powdery blue-green leaves.',
            price: 18,
            image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&h=400&fit=crop'
        },
        {
            id: 8,
            name: 'Jade Plant',
            description: 'Lucky plant with thick, oval-shaped leaves.',
            price: 25,
            image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=400&fit=crop'
        },
        {
            id: 9,
            name: 'Aloe Vera',
            description: 'Medicinal succulent with soothing gel inside leaves.',
            price: 22,
            image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=400&fit=crop'
        },
        {
            id: 10,
            name: 'String of Pearls',
            description: 'Cascading strands of bead-like leaves.',
            price: 30,
            image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&h=400&fit=crop'
        },
        {
            id: 11,
            name: 'Haworthia',
            description: 'Compact succulent with striking white stripes.',
            price: 20,
            image: 'https://images.unsplash.com/photo-1509423350716-97f9360b4e09?w=400&h=400&fit=crop'
        },
        {
            id: 12,
            name: 'Sedum Burrito',
            description: 'Trailing succulent with plump, blue-green leaves.',
            price: 24,
            image: 'https://images.unsplash.com/photo-1459156212016-c812468e2115?w=400&h=400&fit=crop'
        }
    ],
    airPurifying: [
        {
            id: 13,
            name: 'Snake Plant',
            description: 'Virtually indestructible air purifier. Perfect for beginners.',
            price: 32,
            image: 'https://images.unsplash.com/photo-1593482892540-73c9199d1894?w=400&h=400&fit=crop'
        },
        {
            id: 14,
            name: 'Peace Lily',
            description: 'Elegant white blooms and excellent air cleaning.',
            price: 40,
            image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&h=400&fit=crop'
        },
        {
            id: 15,
            name: 'Spider Plant',
            description: 'Arching leaves with baby plantlets. Great for hanging.',
            price: 26,
            image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&h=400&fit=crop'
        },
        {
            id: 16,
            name: 'Boston Fern',
            description: 'Lush, feathery fronds that clean the air beautifully.',
            price: 35,
            image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&h=400&fit=crop'
        },
        {
            id: 17,
            name: 'English Ivy',
            description: 'Trailing vine that filters harmful toxins.',
            price: 28,
            image: 'https://images.unsplash.com/photo-1572688484438-313a6e50c333?w=400&h=400&fit=crop'
        },
        {
            id: 18,
            name: 'Dracaena',
            description: 'Tall, colorful leaves that remove air pollutants.',
            price: 42,
            image: 'https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=400&h=400&fit=crop'
        }
    ]
};

function ProductList() {
    const dispatch = useDispatch();
    const cartItems = useSelector(state => state.cart.items);
    const totalQuantity = useSelector(state => state.cart.totalQuantity);
    const [addedItems, setAddedItems] = useState(new Set());

    const handleAddToCart = (plant) => {
        dispatch(addItem(plant));
        setAddedItems(new Set([...addedItems, plant.id]));
    };

    const isInCart = (plantId) => {
        return cartItems.some(item => item.id === plantId) || addedItems.has(plantId);
    };

    return (
        <div className="product-page">
            {/* Navigation Bar */}
            <nav className="navbar">
                <div className="navbar-container">
                    <Link to="/" className="navbar-logo">🌿 Paradise Nursery</Link>
                    <ul className="navbar-links">
                        <li><Link to="/" className="navbar-link">Home</Link></li>
                        <li><Link to="/products" className="navbar-link">Plants</Link></li>
                        <li><Link to="/about" className="navbar-link">About</Link></li>
                        <li>
                            <Link to="/cart" className="cart-icon-container">
                                <span className="cart-icon">🛒</span>
                                {totalQuantity > 0 && (
                                    <span className="cart-badge">{totalQuantity}</span>
                                )}
                            </Link>
                        </li>
                    </ul>
                </div>
            </nav>

            {/* Product Listing */}
            <div className="container">
                <h1 className="page-title">Our Plant Collection</h1>

                {/* Indoor Plants Category */}
                <div className="category-section">
                    <h2 className="category-title">🏠 Indoor Plants</h2>
                    <div className="product-grid">
                        {plantsData.indoor.map(plant => (
                            <div key={plant.id} className="product-card">
                                <img
                                    src={plant.image}
                                    alt={plant.name}
                                    className="product-image"
                                    onError={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #10b981, #34d399)';
                                        e.target.alt = '';
                                    }}
                                />
                                <div className="product-info">
                                    <h3 className="product-name">{plant.name}</h3>
                                    <p className="product-description">{plant.description}</p>
                                    <p className="product-price">${plant.price}</p>
                                    <button
                                        className="add-to-cart-btn"
                                        onClick={() => handleAddToCart(plant)}
                                        disabled={isInCart(plant.id)}
                                    >
                                        {isInCart(plant.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Succulents Category */}
                <div className="category-section">
                    <h2 className="category-title">🌵 Succulents & Cacti</h2>
                    <div className="product-grid">
                        {plantsData.succulents.map(plant => (
                            <div key={plant.id} className="product-card">
                                <img
                                    src={plant.image}
                                    alt={plant.name}
                                    className="product-image"
                                    onError={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #059669, #10b981)';
                                        e.target.alt = '';
                                    }}
                                />
                                <div className="product-info">
                                    <h3 className="product-name">{plant.name}</h3>
                                    <p className="product-description">{plant.description}</p>
                                    <p className="product-price">${plant.price}</p>
                                    <button
                                        className="add-to-cart-btn"
                                        onClick={() => handleAddToCart(plant)}
                                        disabled={isInCart(plant.id)}
                                    >
                                        {isInCart(plant.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Air Purifying Plants Category */}
                <div className="category-section">
                    <h2 className="category-title">💨 Air Purifying Plants</h2>
                    <div className="product-grid">
                        {plantsData.airPurifying.map(plant => (
                            <div key={plant.id} className="product-card">
                                <img
                                    src={plant.image}
                                    alt={plant.name}
                                    className="product-image"
                                    onError={(e) => {
                                        e.target.style.background = 'linear-gradient(135deg, #064e3b, #059669)';
                                        e.target.alt = '';
                                    }}
                                />
                                <div className="product-info">
                                    <h3 className="product-name">{plant.name}</h3>
                                    <p className="product-description">{plant.description}</p>
                                    <p className="product-price">${plant.price}</p>
                                    <button
                                        className="add-to-cart-btn"
                                        onClick={() => handleAddToCart(plant)}
                                        disabled={isInCart(plant.id)}
                                    >
                                        {isInCart(plant.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default ProductList;
