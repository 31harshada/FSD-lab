import { useEffect, useState } from "react";
import axios from "axios";

function ViewSongs() {
  const [songs, setSongs] = useState([]);

  const fetchSongs = async () => {
    const res = await axios.get("http://localhost:3000/songs/view");
    setSongs(res.data);
  };

  const deleteSong = async (id) => {
    await axios.delete(`http://localhost:3000/songs/delete/${id}`);
    fetchSongs();
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  return (
    <div>
      <h3>All Songs</h3>
      {songs.map((s) => (
        <div key={s._id}>
          {s.title} - {s.artist}
          <button onClick={() => deleteSong(s._id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}

export default ViewSongs;
