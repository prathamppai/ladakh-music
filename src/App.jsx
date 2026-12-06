import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import MusicPlayer from './MusicPlayer';
import './App.css';

const heroImg = '/pexels-simarphotos-32909865.jpg';

function App() {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="app">
      <div className="background-layer">
        <img
          src={heroImg}
          alt="Ladakh Himalayan mountains landscape"
          className="background-image"
        />
        <div className="overlay-gradient" />
      </div>

      <main className="main-content">
        <motion.header
          className="hero-section"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="hero-badge"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <span>Ladakh Archive</span>
          </motion.div>

          <motion.h1
            className="main-title"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Echoes of the High Himalaya
          </motion.h1>

          <motion.p
            className="subtitle"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            Two compositions born from wind, stone, and centuries of chant
          </motion.p>
        </motion.header>

        <motion.section
          className="intro-section"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.25, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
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
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ delay: 0.3, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="section-header"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <h2 className="section-title">Musical Journeys</h2>
            <p className="section-subtitle">
              Two compositions recorded in Ladakh, 2024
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
          transition={{ delay: 0.4, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="footer-text">
            A digital archive of Ladakh's landscape, culture and music.
          </p>
          <p className="footer-credit">
            Photography © Original Artist · Music composed for this archive
          </p>
        </motion.footer>
      </main>
    </div>
  );
}

export default App;