import { useState } from "react";
import axios from "axios";

function AddSong() {
  const [song, setSong] = useState({
    title: "",
    artist: "",
    album: "",
    duration: "",
  });

  const handleChange = (e) => {
    setSong({ ...song, [e.target.name]: e.target.value });
  };

  const addSong = async () => {
    await axios.post("http://localhost:5000/songs/add", song);
    alert("Song Added");
  };

  return (
    <div>
      <h3>Add Song</h3>
      <input name="title" placeholder="Title" onChange={handleChange} />
      <input name="artist" placeholder="Artist" onChange={handleChange} />
      <input name="album" placeholder="Album" onChange={handleChange} />
      <input name="duration" placeholder="Duration" onChange={handleChange} />
      <button onClick={addSong}>Add</button>
    </div>
  );
}

export default AddSong;
