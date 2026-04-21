import { useState } from "react";
import "./App.css";
import Sidebar from "./Sidebar";
import MainContent from "./MainContent";
import PlayerBar from "./PlayerBar";

const SONGS = [
  {
    id: 1,
    title: "Blinding Lights",
    artist: "The Weeknd",
    emoji: "🌃",
    color: "linear-gradient(135deg, #1a1a2e, #e94560)",
    duration: 200,
  },
  {
    id: 2,
    title: "As It Was",
    artist: "Harry Styles",
    emoji: "🌸",
    color: "linear-gradient(135deg, #667eea, #764ba2)",
    duration: 167,
  },
  {
    id: 3,
    title: "Stay",
    artist: "The Kid LAROI",
    emoji: "🔥",
    color: "linear-gradient(135deg, #f093fb, #f5576c)",
    duration: 141,
  },
  {
    id: 4,
    title: "Levitating",
    artist: "Dua Lipa",
    emoji: "✨",
    color: "linear-gradient(135deg, #4facfe, #00f2fe)",
    duration: 203,
  },
  {
    id: 5,
    title: "good 4 u",
    artist: "Olivia Rodrigo",
    emoji: "💚",
    color: "linear-gradient(135deg, #43e97b, #38f9d7)",
    duration: 178,
  },
  {
    id: 6,
    title: "Peaches",
    artist: "Justin Bieber",
    emoji: "🍑",
    color: "linear-gradient(135deg, #fa709a, #fee140)",
    duration: 198,
  },
  {
    id: 7,
    title: "drivers license",
    artist: "Olivia Rodrigo",
    emoji: "🚗",
    color: "linear-gradient(135deg, #a18cd1, #fbc2eb)",
    duration: 242,
  },
  {
    id: 8,
    title: "Watermelon Sugar",
    artist: "Harry Styles",
    emoji: "🍉",
    color: "linear-gradient(135deg, #f6d365, #fda085)",
    duration: 174,
  },
  {
    id: 9,
    title: "Save Your Tears",
    artist: "The Weeknd",
    emoji: "💧",
    color: "linear-gradient(135deg, #30cfd0, #330867)",
    duration: 215,
  },
  {
    id: 10,
    title: "Industry Baby",
    artist: "Lil Nas X",
    emoji: "🎺",
    color: "linear-gradient(135deg, #f093fb, #f5576c)",
    duration: 212,
  },
  {
    id: 11,
    title: "Bad Habits",
    artist: "Ed Sheeran",
    emoji: "🦷",
    color: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
    duration: 231,
  },
  {
    id: 12,
    title: "Heat Waves",
    artist: "Glass Animals",
    emoji: "🌊",
    color: "linear-gradient(135deg, #1a1a2e, #16213e)",
    duration: 238,
  },
];

const PLAYLISTS = [
  { name: "🎵 Top Hits 2024" },
  { name: "💜 Chill Vibes" },
  { name: "🔥 Workout Mix" },
  { name: "🌙 Late Night" },
  { name: "☀️ Morning Boost" },
];

function App() {
  const [currentSong, setCurrentSong] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activePlaylist, setActivePlaylist] = useState(0);

  const handlePlay = (song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  const handleNext = () => {
    if (!currentSong) return;
    const idx = SONGS.findIndex((s) => s.id === currentSong.id);
    const next = SONGS[(idx + 1) % SONGS.length];
    setCurrentSong(next);
    setIsPlaying(true);
  };

  const handlePrev = () => {
    if (!currentSong) return;
    const idx = SONGS.findIndex((s) => s.id === currentSong.id);
    const prev = SONGS[(idx - 1 + SONGS.length) % SONGS.length];
    setCurrentSong(prev);
    setIsPlaying(true);
  };

  return (
    <div className="app-layout">
      <Sidebar
        playlists={PLAYLISTS}
        activePlaylist={activePlaylist}
        onSelectPlaylist={setActivePlaylist}
      />
      <MainContent
        songs={SONGS}
        currentSong={currentSong}
        isPlaying={isPlaying}
        onPlay={handlePlay}
      />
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
