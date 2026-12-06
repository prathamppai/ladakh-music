import { useState, useRef, useEffect } from 'react';
import { motion, animate } from 'framer-motion';

function MusicPlayer({ src, title, description }) {
  const audioRef = useRef(null);
  const progressRef = useRef(null);
  const volumeRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(0.8);
  const [isHoveringProgress, setIsHoveringProgress] = useState(false);
  const [isHoveringVolume, setIsHoveringVolume] = useState(false);
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const [isDraggingVolume, setIsDraggingVolume] = useState(false);
  const progressAnimationRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      if (!isDraggingProgress) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
    };

    const handleVolumeChange = () => {
      setVolume(audio.volume);
    };

    audio.volume = volume;
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('volumechange', handleVolumeChange);

    return () => {
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('volumechange', handleVolumeChange);
    };
  }, [isDraggingProgress, volume]);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play().catch(() => {});
    }
    setIsPlaying(!isPlaying);
  };

  const handleProgressClick = (e) => {
    const audio = audioRef.current;
    if (!audio || !progressRef.current) return;

    const rect = progressRef.current.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * audio.duration;
    setCurrentTime(audio.currentTime);
  };

  const handleProgressMouseDown = () => setIsDraggingProgress(true);
  const handleProgressMouseUp = () => setIsDraggingProgress(false);

  const handleProgressMouseMove = (e) => {
    if (!isDraggingProgress) return;
    handleProgressClick(e);
  };

  const handleVolumeClick = (e) => {
    const audio = audioRef.current;
    if (!audio || !volumeRef.current) return;

    const rect = volumeRef.current.getBoundingClientRect();
    const percent = 1 - (e.clientY - rect.top) / rect.height;
    const newVolume = Math.max(0, Math.min(1, percent));
    audio.volume = newVolume;
    setVolume(newVolume);
  };

  const handleVolumeMouseDown = () => setIsDraggingVolume(true);
  const handleVolumeMouseUp = () => setIsDraggingVolume(false);

  const handleVolumeMouseMove = (e) => {
    if (!isDraggingVolume) return;
    handleVolumeClick(e);
  };

  const formatTime = (time) => {
    if (isNaN(time)) return '0:00';
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const volumePercent = volume * 100;

  return (
    <motion.div
      className="music-player"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <div className="player-info">
        <motion.div
          className="track-title"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {title}
        </motion.div>
        <motion.div
          className="track-description"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          {description}
        </motion.div>
      </div>

      <div className="player-controls">
        <motion.button
          className={`play-button ${isPlaying ? 'playing' : ''}`}
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause' : 'Play'}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          style={{ '--play-state': isPlaying ? 'pause' : 'play' }}
        >
          <svg className="play-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z" />
          </svg>
          <svg className="pause-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
          </svg>
        </motion.button>

        <div className="time-display">
          <span className="current-time">{formatTime(currentTime)}</span>
          <span className="duration-separator">/</span>
          <span className="total-time">{formatTime(duration)}</span>
        </div>

        <div
          className="progress-container"
          ref={progressRef}
          onClick={handleProgressClick}
          onMouseDown={handleProgressMouseDown}
          onMouseUp={handleProgressMouseUp}
          onMouseLeave={handleProgressMouseUp}
          onMouseMove={handleProgressMouseMove}
          onMouseEnter={() => setIsHoveringProgress(true)}
          onMouseLeave={() => setIsHoveringProgress(false)}
          role="slider"
          aria-label="Playback progress"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progressPercent)}
          tabIndex={0}
        >
          <div className="progress-track">
            <motion.div
              className="progress-fill"
              style={{ width: `${progressPercent}%` }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.1, ease: 'linear' }}
            />
            <motion.div
              className="progress-handle"
              initial={{ scale: 0 }}
              animate={{ scale: isHoveringProgress || isDraggingProgress || isPlaying ? 1 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            />
          </div>
          <div className="progress-hover-preview" style={{ left: `${progressPercent}%` }}>
            {formatTime(currentTime)}
          </div>
        </div>

        <div className="volume-container">
          <button
            className="volume-button"
            onClick={() => {
              const audio = audioRef.current;
              if (audio) {
                audio.muted = !audio.muted;
              }
            }}
            aria-label="Toggle mute"
          >
            <svg className="volume-icon volume-high" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              <path d="M14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
            </svg>
            <svg className="volume-icon volume-muted" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16.5 12c0-1.77-1.02-3.29-2.5-4.03v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3L3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06c1.38-.31 2.63-.95 3.69-1.81L19.73 21 21 19.73l-9-9L4.27 3zM12 4L9.91 6.09 12 8.18V4z" />
            </svg>
          </button>

          <div
            className={`volume-slider ${isHoveringVolume || isDraggingVolume || volume > 0 ? 'visible' : ''}`}
            ref={volumeRef}
            onMouseEnter={() => setIsHoveringVolume(true)}
            onMouseLeave={() => setIsHoveringVolume(false)}
            onMouseDown={handleVolumeMouseDown}
            onMouseUp={handleVolumeMouseUp}
            onMouseLeave={handleVolumeMouseUp}
            onMouseMove={handleVolumeMouseMove}
            role="slider"
            aria-label="Volume"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(volumePercent)}
            tabIndex={0}
          >
            <div className="volume-track">
              <div className="volume-fill" style={{ height: `${volumePercent}%` }} />
              <motion.div
                className="volume-handle"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: isHoveringVolume || isDraggingVolume ? 1 : 0, x: isHoveringVolume || isDraggingVolume ? 0 : 10 }}
                transition={{ duration: 0.2 }}
              />
            </div>
          </div>
        </div>
      </div>

      <audio ref={audioRef} src={src} preload="metadata" />
    </motion.div>
  );
}

export default MusicPlayer;