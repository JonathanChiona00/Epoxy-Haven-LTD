import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Search, ShoppingCart, X, Mail, MessageCircle, Plus, Minus, Trash2 } from 'lucide-react';
import '../styles/Shop.css';

const categories = ["All Products", "Artistic Series", "Casting & Surfaces", "Industrial Flooring", "Effect Pigments", "Prep & Primers"];

const products = [
    { id: 1, name: "Art Epoxy Premium", category: "Artistic Series", image: "/Images/Art Epoxy.JPG" },
    { id: 2, name: "Art Epoxy Crystal", category: "Artistic Series", image: "/Images/Art Epoxy2.JPG" },
    { id: 3, name: "Art Epoxy Pro", category: "Artistic Series", image: "/Images/Art Epoxy3.JPG" },
    { id: 4, name: "Casting Epoxy Deep Pour", category: "Casting & Surfaces", image: "/Images/Casting Epoxy.JPG" },
    { id: 5, name: "Surface Cast Pro", category: "Casting & Surfaces", image: "/Images/Surface Cast Epoxy.JPG" },
    { id: 6, name: "Surface Casting Elite", category: "Casting & Surfaces", image: "/Images/Surface Casting.JPG" },
    { id: 7, name: "Floorpoxy Industrial", category: "Industrial Flooring", image: "/Images/Floorpoxy 1.JPG" },
    { id: 8, name: "Floorpoxy Heavy Duty", category: "Industrial Flooring", image: "/Images/Floorpoxy 2.JPG" },
    { id: 9, name: "Titan Coat Epoxy", category: "Industrial Flooring", image: "/Images/Titan Coat Epoxy.JPG" },
    { id: 10, name: "Titan Coat Premix", category: "Industrial Flooring", image: "/Images/Titan Coat Premix.JPG" },
    { id: 11, name: "Primerpoxy Base", category: "Prep & Primers", image: "/Images/Primerpoxy.JPG" },
    { id: 12, name: "Primerpoxy Seal", category: "Prep & Primers", image: "/Images/Primerpoxy 2.JPG" },
    { id: 13, name: "Flake Kit Designer", category: "Prep & Primers", image: "/Images/Flake Kit.JPG" },
    { id: 14, name: "Flakes Epoxy Blend", category: "Prep & Primers", image: "/Images/Flakes Epoxy.JPG" },
    { id: 15, name: "Epoxy Pigments Variety", category: "Effect Pigments", image: "/Images/Epoxy Pigments variety.JPG" },
    { id: 16, name: "Epoxy Pigments Pro", category: "Effect Pigments", image: "/Images/Epoxy Pigments.JPG" }
];

const Shop = () => {
    const [activeCategory, setActiveCategory] = useState("All Products");
    const [cart, setCart] = useState([]);
    const [isCartOpen, setIsCartOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [customerName, setCustomerName] = useState("");
    const [customerNotes, setCustomerNotes] = useState("");

    const filteredProducts = products.filter(p => {
        const matchesCategory = activeCategory === "All Products" || p.category === activeCategory;
        const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    const addToCart = (product) => {
        setCart(prev => {
            const existing = prev.find(item => item.id === product.id);
            if (existing) {
                return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
            }
            return [...prev, { ...product, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const updateQuantity = (id, delta) => {
        setCart(prev => prev.map(item => {
            if (item.id === id) {
                const newQty = Math.max(1, item.quantity + delta);
                return { ...item, quantity: newQty };
            }
            return item;
        }));
    };

    const removeFromCart = (id) => {
        setCart(prev => prev.filter(item => item.id !== id));
    };

    const formatCartForMessage = () => {
        const now = new Date();
        const timeStamp = `${now.toLocaleDateString()} at ${now.toLocaleTimeString()}`;

        let message = `🛒 *NEW ORDER FROM EPOXY HAVEN INTERIORS*\n`;
        message += `👤 Client Name: ${customerName || 'Not provided'}\n`;
        if (customerNotes) {
            message += `📝 Custom Details/Notes: ${customerNotes}\n`;
        }
        message += `📅 Requested on: ${timeStamp}\n`;
        message += `------------------------------------------\n\n`;

        cart.forEach((item, index) => {
            message += `${index + 1}. *${item.name}*\n`;
            message += `   Category: ${item.category}\n`;
            message += `   Quantity: ${item.quantity}\n`;
            message += `------------------------------------------\n`;
        });

        message += `\nPlease confirm availability and shipping details. Thank you!\n`;
        message += `🌐 Epoxy Haven Interiors Website: https://epoxyhaveninteriors.com/`;
        return message;
    };

    const handleWhatsAppOrder = () => {
        const message = encodeURIComponent(formatCartForMessage());
        window.open(`https://wa.me/263771536382?text=${message}`, '_blank');
    };

    const handleEmailOrder = () => {
        const subject = "Product Order Request - Epoxy Haven Interiors";
        const body = encodeURIComponent(formatCartForMessage());
        window.location.href = `mailto:tadiwachiona@gmail.com?subject=${subject}&body=${body}`;
    };

    return (
        <section className="shop-section" id="shop">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="section-header"
            >
                <h2 className="neon-text">Precision <span className="text-white">Product Collection</span></h2>
                <p>Curated Professional Grade Epoxy Systems</p>
            </motion.div>

            <div className="shop-controls glass">
                <div className="categories-list">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`cat-btn ${activeCategory === cat ? 'active' : ''}`}
                            onClick={() => setActiveCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="control-right">
                    <div className="search-box">
                        <Search size={18} />
                        <input
                            type="text"
                            placeholder="Filter products..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    <button className="cart-trigger glass-btn" onClick={() => setIsCartOpen(true)}>
                        <ShoppingCart size={22} className="neon-text" />
                        {cart.length > 0 && <span className="cart-count">{cart.length}</span>}
                    </button>
                </div>
            </div>

            <motion.div
                layout
                className="products-grid"
            >
                <AnimatePresence mode='popLayout'>
                    {filteredProducts.map((product, index) => (
                        <motion.div
                            key={product.id}
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            transition={{ duration: 0.4, delay: index * 0.05 }}
                            className="product-card glass"
                        >
                            <div className="card-image">
                                <div className="image-blur-effect"></div>
                                <img src={process.env.PUBLIC_URL + product.image} alt={product.name} />
                                <div className="category-tag">{product.category}</div>
                            </div>
                            <div className="card-info">
                                <h3>{product.name}</h3>
                                <div className="price-row" style={{ justifyContent: 'center' }}>
                                    <button className="add-to-cart" onClick={() => addToCart(product)} style={{ width: '100%' }}>
                                        <Plus size={18} /> Add to Cart
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            <AnimatePresence>
                {isCartOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="cart-overlay"
                        onClick={() => setIsCartOpen(false)}
                    >
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="cart-drawer glass"
                            onClick={e => e.stopPropagation()}
                        >
                            <div className="cart-header">
                                <h2 className="neon-text">Shopping Cart</h2>
                                <button onClick={() => setIsCartOpen(false)} className="close-btn"><X /></button>
                            </div>

                            <div className="cart-items">
                                {cart.length === 0 ? (
                                    <div className="empty-cart">
                                        <ShoppingBag size={48} className="text-gray" />
                                        <p>Your cart is empty</p>
                                    </div>
                                ) : (
                                    cart.map(item => (
                                        <motion.div
                                            key={item.id}
                                            initial={{ x: 20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            className="cart-item glass"
                                        >
                                            <img src={process.env.PUBLIC_URL + item.image} alt={item.name} />
                                            <div className="item-details">
                                                <h4>{item.name}</h4>
                                                <div className="qty-controls">
                                                    <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14} /></button>
                                                    <span>{item.quantity}</span>
                                                    <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14} /></button>
                                                    <button className="remove-btn" onClick={() => removeFromCart(item.id)}><Trash2 size={16} /></button>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="cart-footer">
                                    <div className="customer-details-form">
                                        <input
                                            type="text"
                                            placeholder="Your Name"
                                            value={customerName}
                                            onChange={(e) => setCustomerName(e.target.value)}
                                            className="customer-input glass"
                                        />
                                        <textarea
                                            placeholder="Relevant custom details or specific needs..."
                                            value={customerNotes}
                                            onChange={(e) => setCustomerNotes(e.target.value)}
                                            className="customer-textarea glass"
                                            rows="2"
                                        />
                                    </div>
                                    <div className="order-options">
                                        <button className="order-btn whatsapp" onClick={handleWhatsAppOrder}>
                                            <MessageCircle size={20} /> Checkout via WhatsApp
                                        </button>
                                        <button className="order-btn email" onClick={handleEmailOrder}>
                                            <Mail size={20} /> Checkout via Email
                                        </button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Shop;
