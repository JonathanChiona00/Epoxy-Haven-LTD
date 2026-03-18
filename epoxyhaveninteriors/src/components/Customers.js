import React from 'react';
import '../styles/Customers.css';

const customers = [
    { name: "City Mall Center", logo: "🏢" },
    { name: "Lux Auto Gallery", logo: "🏎️" },
    { name: "Grand Hotel", logo: "🏨" },
    { name: "Tech Park", logo: "💻" },
    { name: "Elite Gym", logo: "🏋️" },
    { name: "Modern Villas", logo: "🏡" }
];

const Customers = () => {
    return (
        <section className="customers-section" id="customers">
            <div className="section-title">
                <h2 className="neon-text">Trusted <span className="text-white">Partners</span></h2>
                <p>They trusted us for their seamless finishes</p>
            </div>

            <div className="customers-marquee">
                <div className="marquee-content">
                    {[...customers, ...customers].map((customer, index) => (
                        <div key={index} className="customer-card glass">
                            <span className="customer-logo">{customer.logo}</span>
                            <span className="customer-name">{customer.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Customers;
