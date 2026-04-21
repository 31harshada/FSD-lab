import { useState, useEffect } from "react";
import "./App.css";
import Sidebar from "./components/Sidebar";
import MainContent from "./components/MainContent";
import PlayerBar from "./components/PlayerBar";
import ManageSongs from "./components/ManageSongs";

const PLAYLISTS = [
  { name: "🎵 Top Hits 2024" },
  { name: "💜 Chill Vibes" },
  { name: "🔥 Workout Mix" },
];

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePlaylist, setActivePlaylist] = useState(0);
  const [view, setView] = useState("home");
  const [dbSongs, setDbSongs] = useState([]);

  const fetchDbSongs = async () => {
    try {
      const res = await fetch("http://localhost:5000/songs/view");
      const data = await res.json();
      setDbSongs(data);
    } catch (e) {
      console.error("Backend not connected:", e);
    }
  };

  useEffect(() => {
    fetchDbSongs();
  }, []);

  const allSongs = dbSongs.map((s, i) => ({
    id: s._id,
    title: s.title,
    artist: s.artist,
    album: s.album,
    duration: s.duration,
    emoji: ["🎵", "🌃", "🌸", "🔥", "💜", "🎶", "🎸", "🎹"][i % 8],
    color: [
      "linear-gradient(135deg, #1a1a2e, #e94560)",
      "linear-gradient(135deg, #667eea, #764ba2)",
      "linear-gradient(135deg, #11998e, #38ef7d)",
      "linear-gradient(135deg, #fc4a1a, #f7b733)",
      "linear-gradient(135deg, #4776e6, #8e54e9)",
      "linear-gradient(135deg, #f953c6, #b91d73)",
      "linear-gradient(135deg, #16213e, #0f3460)",
      "linear-gradient(135deg, #1fa2ff, #12d8fa)",
    ][i % 8],
  }));

  const handlePlay = (song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (!currentSong || allSongs.length === 0) return;
    const idx = allSongs.findIndex((s) => s.id === currentSong.id);
    setCurrentSong(allSongs[(idx + 1) % allSongs.length]);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (!currentSong || allSongs.length === 0) return;
    const idx = allSongs.findIndex((s) => s.id === currentSong.id);
    setCurrentSong(allSongs[(idx - 1 + allSongs.length) % allSongs.length]);
    setIsPlaying(true);
  };

  return (
    <div className="app-layout">
      <Sidebar
        playlists={PLAYLISTS}
        activePlaylist={activePlaylist}
        onSelectPlaylist={setActivePlaylist}
        view={view}
        onSetView={setView}
      />

      {view === "home" ? (
        <MainContent
          songs={allSongs}
          currentSong={currentSong}
          isPlaying={isPlaying}
          onPlay={handlePlay}
        />
      ) : (
        <ManageSongs onRefresh={fetchDbSongs} />
      )}

      <PlayerBar
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlayPause={() => setIsPlaying(!isPlaying)}
        onNext={handleNext}
        onPrev={handlePrev}
      />
    </div>
  );
}

export default App;
