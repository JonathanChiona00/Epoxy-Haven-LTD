import React, { useEffect, useRef } from 'react';
import './styles/Global.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Shop from './components/Shop';
import QuickLinks from './components/QuickLinks';
import Quote from './components/Quote';
import Testimonials from './components/Testimonials';

function App() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.defaultMuted = true;
      videoRef.current.muted = true;
      const playPromise = videoRef.current.play();
      if (playPromise !== undefined) {
        playPromise.catch((error) => {
          console.error("Auto-play was prevented by the browser:", error);
        });
      }
    }
  }, []);

  return (
    <div className="App">
      <video
        ref={videoRef}
        className="video-background"
        autoPlay
        loop
        muted
        playsInline
      >
        <source src={process.env.PUBLIC_URL + "/Website Videos/Landing Page Video.mp4"} type="video/mp4" />
      </video>
      <Header />
      <main>
        <Hero />
        <QuickLinks />
        <Shop />
        <Testimonials />
        <Quote />
      </main>
      <footer style={{
        padding: '60px 40px',
        textAlign: 'center',
        color: 'var(--text-gray)',
        background: 'rgba(0,0,0,0.8)',
        backdropFilter: 'blur(10px)',
        borderTop: '1px solid var(--glass-border)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '20px'
      }}>
        <p>&copy; {new Date().getFullYear()} Epoxy Haven Interiors. All Rights Reserved.</p>
        <button
          className="btn-secondary neon-border"
          style={{
            padding: '10px 25px',
            fontSize: '0.9rem',
            background: 'transparent',
            color: 'var(--neon-teal)',
            cursor: 'default',
            borderRadius: '50px',
            fontWeight: '800',
            letterSpacing: '1px'
          }}
        >
          DESIGNED BY JONATHAN CHIONA
        </button>
        <p style={{ marginTop: '10px', fontSize: '0.8rem' }}>Precision. Perfection. Seamless Finishes.</p>
      </footer>
    </div>
  );
}

export default App;
