import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageCircle, Calendar, Clock as ClockIcon } from 'lucide-react';
import '../styles/Quote.css';

const Quote = () => {
    const [dateTime, setDateTime] = useState(new Date());
    const [clientName, setClientName] = useState('');
    const [customDetails, setCustomDetails] = useState('');

    useEffect(() => {
        const timer = setInterval(() => setDateTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    const formatDate = (date) => date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
    const formatTime = (date) => date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });

    const handleWhatsApp = () => {
        let message = `🛒 *NEW QUOTE REQUEST FROM EPOXY HAVEN INTERIORS*\n`;
        message += `👤 Client Name: ${clientName || 'Not provided'}\n`;
        if (customDetails) {
            message += `📝 Custom Details/Notes: ${customDetails}\n`;
        }
        message += `📅 Requested on: ${formatDate(dateTime)} at ${formatTime(dateTime)}\n`;
        message += `------------------------------------------\n`;
        message += `Hello Jonathan, I would like to request a professional quote for an Epoxy project.\n`;
        message += `\n🌐 Epoxy Haven Interiors Website: https://epoxyhaveninteriors.com/`;

        const url = `https://wa.me/263771536382?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank');
    };

    const handleEmail = () => {
        const subject = `Official Quote Request - ${clientName || 'Client'} - Epoxy Haven Interiors`;
        let body = `Hello Jonathan,\n\nI am reaching out to request a quotation for epoxy services.\n\n`;
        body += `👤 Client Name: ${clientName || 'Not provided'}\n`;
        if (customDetails) {
            body += `📝 Custom Details/Notes: ${customDetails}\n\n`;
        }
        body += `System Timestamp: ${formatDate(dateTime)} at ${formatTime(dateTime)}\n\n`;
        body += `🌐 Epoxy Haven Interiors Website: https://epoxyhaveninteriors.com/`;

        const url = `mailto:tadiwachiona@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
        window.location.href = url;
    };

    return (
        <section className="quote-section" id="quote">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="quote-container glass neon-border"
            >
                <h2 className="neon-text">Precision <span className="text-white">Surface Analytics</span></h2>
                <p className="quote-desc">Request a high-end calibration for your space. Select your preferred transmission channel below.</p>

                <div className="time-stamp-display glass">
                    <div className="stamp-box">
                        <Calendar size={18} className="neon-text" />
                        <span>{formatDate(dateTime)}</span>
                    </div>
                    <div className="stamp-box">
                        <ClockIcon size={18} className="neon-text" />
                        <span className="current-seconds neon-text">{formatTime(dateTime)}</span>
                    </div>
                </div>

                <div className="quote-customer-form glass">
                    <input
                        type="text"
                        placeholder="Your Name / Company"
                        value={clientName}
                        onChange={(e) => setClientName(e.target.value)}
                        className="customer-input glass"
                    />
                    <textarea
                        placeholder="Project details, timeline, or specific needs..."
                        value={customDetails}
                        onChange={(e) => setCustomDetails(e.target.value)}
                        className="customer-textarea glass"
                        rows="3"
                    />
                </div>

                <div className="quote-options">
                    <motion.button
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="quote-card gmail"
                        onClick={handleEmail}
                    >
                        <div className="icon-wrapper">
                            <Mail size={28} />
                        </div>
                        <div className="card-text">
                            <h3>SECURE EMAIL</h3>
                            <p>tadiwachiona@gmail.com</p>
                        </div>
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, y: -5 }}
                        whileTap={{ scale: 0.98 }}
                        className="quote-card whatsapp"
                        onClick={handleWhatsApp}
                    >
                        <div className="icon-wrapper">
                            <MessageCircle size={28} />
                        </div>
                        <div className="card-text">
                            <h3>DIRECT WHATSAPP</h3>
                            <p>Contact Jonathan Chiona</p>
                        </div>
                    </motion.button>
                </div>
            </motion.div>
        </section>
    );
};

export default Quote;
