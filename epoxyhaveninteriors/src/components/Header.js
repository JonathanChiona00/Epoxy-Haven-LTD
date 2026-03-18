import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Clock, Users, Eye } from 'lucide-react';
import '../styles/Header.css';

const Header = () => {
  const [time, setTime] = useState(new Date());
  const [stats, setStats] = useState({ active: 42, visitors: 1250 });

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    const statsTimer = setInterval(() => {
      setStats(prev => ({
        active: Math.max(10, prev.active + (Math.random() > 0.5 ? 1 : -1)),
        visitors: prev.visitors + (Math.random() > 0.8 ? 1 : 0)
      }));
    }, 3000);

    return () => {
      clearInterval(timer);
      clearInterval(statsTimer);
    };
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('en-US', {
      hour12: true,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="header-container glass"
    >
      <div className="stats-bar">
        <div className="stat-item">
          <Users size={14} className="neon-text" />
          <span>LIVE USERS: <b className="rolling-number neon-text">{stats.active}</b></span>
        </div>
        <div className="stat-item">
          <Eye size={14} className="neon-text" />
          <span>TODAY'S VISITS: <b className="rolling-number">{stats.visitors.toLocaleString()}</b></span>
        </div>
        <div className="clock-item">
          <Clock size={14} className="neon-text" />
          <span className="current-date">{formatDate(time)}</span>
          <span className="current-time neon-text">{formatTime(time)}</span>
        </div>
      </div>

      <div className="nav-main">
        <div className="logo neon-text">
          EPOXY<span className="text-white">HAVEN</span>
        </div>
        <div className="nav-links">
          {['home', 'quicklinks', 'shop', 'quote'].map((link) => (
            <a key={link} href={`#${link}`} className="nav-link-item">
              {link.toUpperCase()}
              <motion.div
                className="nav-underline"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </a>
          ))}
          <button className="btn-primary quote-btn" onClick={() => window.location.href = "#quote"}>
            Get Quote
          </button>
        </div>
      </div>
    </motion.nav>
  );
};

export default Header;
