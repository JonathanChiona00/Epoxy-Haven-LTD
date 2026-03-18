import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import '../styles/Hero.css';

const Hero = () => {
    const [count, setCount] = useState(0);
    const targetCount = 1547;

    useEffect(() => {
        let start = 0;
        const duration = 2000;
        const increment = Math.ceil(targetCount / (duration / 16));

        const timer = setInterval(() => {
            start += increment;
            if (start >= targetCount) {
                setCount(targetCount);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, 16);

        return () => clearInterval(timer);
    }, []);

    return (
        <section className="hero-section" id="home">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="hero-content"
            >
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.2, duration: 0.8 }}
                >
                    MASTERING THE ART OF <span className="neon-text">SEAMLESS</span> EPOXY
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="hero-subtitle"
                >
                    Advanced Chemical Engineering Meets Interior Design.
                    Explore our range of artistic and industrial-grade epoxy systems.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.8 }}
                    className="hero-stats"
                >
                    <div className="big-counter">
                        <h2 className="neon-text">{count.toLocaleString()}+</h2>
                        <p>INSTALLED SURFACES</p>
                    </div>
                </motion.div>

                <div className="hero-actions">
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-primary"
                        onClick={() => window.location.href = '#quote'}
                    >
                        Immediate Quotation
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="btn-secondary"
                        onClick={() => window.location.href = '#shop'}
                    >
                        Explore Materials
                    </motion.button>
                </div>
            </motion.div>

            <div className="hero-glow-container">
                <div className="hero-glow-1"></div>
                <div className="hero-glow-2"></div>
            </div>
        </section>
    );
};

export default Hero;
