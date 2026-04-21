function SongCard({ song, isPlaying, onPlay }) {
  return (
    <div className={`song-card ${isPlaying ? "playing" : ""}`} onClick={onPlay}>
      <div className="album-art" style={{ background: song.color }}>
        {song.emoji}
        <button
          className="play-btn-overlay"
          onClick={(e) => {
            e.stopPropagation();
            onPlay();
          }}
        >
          {isPlaying ? (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          )}
        </button>
      </div>
      <div className="song-title">{song.title}</div>
      <div className="song-artist">{song.artist}</div>
      {isPlaying && (
        <div className="playing-indicator">
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
          <div className="bar"></div>
        </div>
      )}
    </div>
  );
}

export default SongCard;
