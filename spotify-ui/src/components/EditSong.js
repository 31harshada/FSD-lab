import { useState } from "react";
import axios from "axios";

function EditSong() {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [artist, setArtist] = useState("");
  const [album, setAlbum] = useState("");
  const [duration, setDuration] = useState("");

  const updateSong = async () => {
    if (!id) {
      alert("Please enter a Song ID");
      return;
    }
    await axios.put(`http://localhost:5000/songs/update/${id}`, {
      title,
      artist,
      album,
      duration,
    });
    alert("Song Updated Successfully!");
    setId("");
    setTitle("");
    setArtist("");
    setAlbum("");
    setDuration("");
  };

  return (
    <div>
      <h3>Update Song</h3>
      <input
        placeholder="Song ID (from MongoDB)"
        value={id}
        onChange={(e) => setId(e.target.value)}
      />
      <input
        placeholder="New Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        placeholder="New Artist"
        value={artist}
        onChange={(e) => setArtist(e.target.value)}
      />
      <input
        placeholder="New Album"
        value={album}
        onChange={(e) => setAlbum(e.target.value)}
      />
      <input
        placeholder="New Duration"
        value={duration}
        onChange={(e) => setDuration(e.target.value)}
      />
      <button onClick={updateSong}>Update</button>
    </div>
  );
}

export default EditSong;
