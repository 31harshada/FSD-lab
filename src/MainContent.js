import SongCard from './SongCard';

function MainContent({ songs, currentSong, isPlaying, onPlay }) {
  const recentSongs = songs.slice(0, 6);
  const popularSongs = songs.slice(6);

  return (
    <main className="main-content">
      <div className="main-header">
        <div className="nav-arrows">
          <button className="nav-arrow-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20v-2z"/>
            </svg>
          </button>
          <button className="nav-arrow-btn">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z"/>
            </svg>
          </button>
        </div>
        <div className="user-avatar">U</div>
      </div>

      <div className="content-body">
        <h2 className="section-title">Good Evening 🌙</h2>
        <div className="songs-grid">
          {recentSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isPlaying={isPlaying && currentSong?.id === song.id}
              onPlay={() => onPlay(song)}
            />
          ))}
        </div>

        <h2 className="section-title">Popular Right Now</h2>
        <div className="songs-grid">
          {popularSongs.map((song) => (
            <SongCard
              key={song.id}
              song={song}
              isPlaying={isPlaying && currentSong?.id === song.id}
              onPlay={() => onPlay(song)}
            />
          ))}
        </div>
      </div>
    </main>
  );
}

export default MainContent;
