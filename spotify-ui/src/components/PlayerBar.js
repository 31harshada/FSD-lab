import { useState, useEffect, useRef } from "react";

function PlayerBar({ currentSong, isPlaying, onPlayPause, onNext, onPrev }) {
  const [progress, setProgress] = useState(0);
  const [volume, setVolume] = useState(70);
  const [liked, setLiked] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const intervalRef = useRef(null);
  const duration = 210;

  useEffect(() => {
    if (isPlaying) {
      intervalRef.current = setInterval(() => {
        setCurrentTime((prev) => {
          if (prev >= duration) {
            onNext();
            return 0;
          }
          return prev + 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }
    return () => clearInterval(intervalRef.current);
  }, [isPlaying]);

  useEffect(() => {
    setCurrentTime(0);
    setProgress(0);
    setLiked(false);
  }, [currentSong]);

  useEffect(() => {
    setProgress((currentTime / duration) * 100);
  }, [currentTime]);

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, "0")}`;
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    const newTime = Math.floor(pct * duration);
    setCurrentTime(newTime);
  };

  if (!currentSong) {
    return (
      <div className="player-bar">
        <div className="player-song-info">
          <div className="player-art" style={{ background: "#282828" }}>
            🎵
          </div>
          <div className="player-meta">
            <div
              className="player-song-name"
              style={{ color: "var(--text-muted)" }}
            >
              No song selected
            </div>
            <div className="player-artist-name">Pick a song to play</div>
          </div>
        </div>
        <div className="player-controls">
          <div className="control-buttons">
            <button className="ctrl-btn" disabled>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
              </svg>
            </button>
            <button className="play-pause-btn" disabled>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </button>
            <button className="ctrl-btn" disabled>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 18l8.5-6L6 6v12zm2-8.14 4.96 3.5L8 16.14V9.86z" />
                <path d="M16 6h2v12h-2z" />
              </svg>
            </button>
          </div>
          <div className="progress-section">
            <span className="time-label">0:00</span>
            <div className="progress-bar">
              <div className="progress-fill" style={{ width: "0%" }}></div>
            </div>
            <span className="time-label">3:30</span>
          </div>
        </div>
        <div className="player-right">
          <div className="volume-section">
            <button className="volume-btn">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z" />
              </svg>
            </button>
            <div className="volume-slider">
              <div className="volume-fill" style={{ width: "70%" }}></div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="player-bar">
      {/* Left: Song Info */}
      <div className="player-song-info">
        <div className="player-art" style={{ background: currentSong.color }}>
          {currentSong.emoji}
        </div>
        <div className="player-meta">
          <div className="player-song-name">{currentSong.title}</div>
          <div className="player-artist-name">{currentSong.artist}</div>
        </div>
        <button
          className={`like-btn ${liked ? "liked" : ""}`}
          onClick={() => setLiked(!liked)}
        >
          {liked ? (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M16.5 3c-1.74 0-3.41.81-4.5 2.09C10.91 3.81 9.24 3 7.5 3 4.42 3 2 5.42 2 8.5c0 3.78 3.4 6.86 8.55 11.54L12 21.35l1.45-1.32C18.6 15.36 22 12.28 22 8.5 22 5.42 19.58 3 16.5 3zm-4.4 15.55-.1.1-.1-.1C7.14 14.24 4 11.39 4 8.5 4 6.5 5.5 5 7.5 5c1.54 0 3.04.99 3.57 2.36h1.87C13.46 5.99 14.96 5 16.5 5c2 0 3.5 1.5 3.5 3.5 0 2.89-3.14 5.74-7.9 10.05z" />
            </svg>
          )}
        </button>
      </div>

      {/* Center: Controls */}
      <div className="player-controls">
        <div className="control-buttons">
          <button className="ctrl-btn" onClick={onPrev}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 6h2v12H6zm3.5 6 8.5 6V6z" />
            </svg>
          </button>
          <button className="play-pause-btn" onClick={onPlayPause}>
            {isPlaying ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <button className="ctrl-btn" onClick={onNext}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 18l8.5-6L6 6v12zm2-8.14 4.96 3.5L8 16.14V9.86z" />
              <path d="M16 6h2v12h-2z" />
            </svg>
          </button>
        </div>
        <div className="progress-section">
          <span className="time-label">{formatTime(currentTime)}</span>
          <div className="progress-bar" onClick={handleProgressClick}>
            <div className="progress-fill" style={{ width: `${progress}%` }}>
              <div className="progress-thumb"></div>
            </div>
          </div>
          <span className="time-label">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Right: Volume */}
      <div className="player-right">
        <div className="volume-section">
          <button className="volume-btn">
            {volume === 0 ? (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51C20.63 14.91 21 13.5 21 12c0-4.28-2.99-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0 0 17.73 18l1.27 1.27L20.27 18 5.27 3 4.27 3zM12 4 9.91 6.09 12 8.18V4z" />
              </svg>
            ) : (
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
              </svg>
            )}
          </button>
          <div className="volume-slider" style={{ position: "relative" }}>
            <div className="volume-fill" style={{ width: `${volume}%` }}></div>
            <input
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={(e) => setVolume(Number(e.target.value))}
              style={{
                position: "absolute",
                top: "-6px",
                opacity: 0,
                width: "100%",
                cursor: "pointer",
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default PlayerBar;
