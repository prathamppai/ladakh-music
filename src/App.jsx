import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MusicPlayer from './MusicPlayer';
import './App.css';

const heroImg = '/pexels-simarphotos-32909865.jpg';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const parallaxOffset = scrollY * 0.3;

  return (
    <div className="app">
      <motion.div
        className="background-layer"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{ transform: `translateY(${parallaxOffset}px)` }}
      >
        <img
          src={heroImg}
          alt="Ladakh Himalayan mountains landscape"
          className="background-image"
        />
        <div className="overlay-gradient" />
        <div className="overlay-dark" />
      </motion.div>

      <main className="main-content">
        <motion.header
          className="hero-section"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: 'easeOut' }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6, type: 'spring', stiffness: 100 }}
          >
            <span className="badge-dot" aria-hidden="true" />
            <span>Digital Archive</span>
          </motion.div>

          <motion.h1
            className="main-title"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8, ease: 'easeOut' }}
          >
            THE SOUL OF LADAKH
          </motion.h1>

          <motion.p
            className="subtitle"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8, ease: 'easeOut' }}
          >
            Where the mountains touch the sky.
          </motion.p>
        </motion.header>

        <motion.section
          className="intro-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 0.8, duration: 0.8, ease: 'easeOut' }}
        >
          <div className="intro-content">
            <motion.p className="intro-paragraph">
              Nestled in the heart of the Himalayas, Ladakh rises like a crown of stone and light.
              Ancient monasteries cling to cliff faces where prayer flags dance in winds that have
              carried chants for centuries. Here, the air is thin but the spirit runs deep —
              a land where every valley holds a story, every peak witnesses a prayer.
            </motion.p>
            <motion.p className="intro-paragraph">
              This collection captures the sounds that echo through high mountain passes and
              quiet village courtyards. Traditional instruments merge with the whispers of
              glacial streams, creating melodies as timeless as the landscape itself.
              Welcome to a journey through Ladakh's musical soul.
            </motion.p>
          </div>
        </motion.section>

        <motion.section
          className="music-section"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ delay: 1, duration: 0.8, ease: 'easeOut' }}
        >
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h2 className="section-title">Musical Journeys</h2>
            <p className="section-subtitle">
              Two compositions inspired by the roof of the world
            </p>
          </motion.div>

          <div className="players-grid">
            <MusicPlayer
              src="/Ladakh, Carry Us.mp3"
              title="Ladakh, Carry Us"
              description="A meditative journey across high mountain passes, where ancient chants meet the wind's eternal song. Traditional dungchen horns echo through valleys carved by glaciers."
            />
            <MusicPlayer
              src="/Ladakh, Hold us .mp3"
              title="Ladakh, Hold Us"
              description="An intimate reflection on belonging and refuge. Gentle strings and atmospheric textures capture the warmth of Ladakhi hearths against the vast, starlit Himalayan night."
            />
          </div>
        </motion.section>

        <motion.footer
          className="footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.2, duration: 0.8 }}
        >
          <p className="footer-text">
            A digital celebration of Ladakh's landscape, culture and music.
          </p>
          <p className="footer-credit">
            Photography &copy; Original Artist &middot; Music composed for this archive
          </p>
        </motion.footer>
      </main>

      <div className="scroll-indicator" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M12 5v14M19 12l-7 7-7-7" />
        </svg>
      </div>
    </div>
  );
}

export default App;