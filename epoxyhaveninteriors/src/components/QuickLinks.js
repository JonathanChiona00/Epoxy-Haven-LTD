import React from 'react';
import { Home, ShoppingBag, MessageSquare, Star, Info, ShieldCheck } from 'lucide-react';
import '../styles/QuickLinks.css';

const QuickLinks = () => {
    const links = [
        { name: "Home", icon: <Home size={20} />, href: "#home" },
        { name: "Shop", icon: <ShoppingBag size={20} />, href: "#shop" },
        { name: "Request Quote", icon: <MessageSquare size={20} />, href: "#quote" },
        { name: "Reviews", icon: <Star size={20} />, href: "#home" },
        { name: "Technical Specs", icon: <ShieldCheck size={20} />, href: "#shop" },
        { name: "About Us", icon: <Info size={20} />, href: "#home" },
    ];

    return (
        <section className="quicklinks-section" id="quicklinks">
            <div className="section-title">
                <h2 className="neon-text">Quick <span className="text-white">Navigation</span></h2>
                <p>Explore Epoxy Haven Interiors with ease</p>
            </div>

            <div className="links-grid">
                {links.map((link, index) => (
                    <a key={index} href={link.href} className="link-card glass">
                        <div className="link-icon neon-text">{link.icon}</div>
                        <span className="link-name">{link.name}</span>
                    </a>
                ))}
            </div>
        </section>
    );
};

export default QuickLinks;
