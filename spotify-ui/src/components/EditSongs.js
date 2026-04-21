import { useState } from "react";
import axios from "axios";

function EditSong() {
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");

  const updateSong = async () => {
    await axios.put(`http://localhost:3000/songs/update/${id}`, {
      title,
    });
    alert("Updated");
  };

  return (
    <div>
      <h3>Update Song</h3>
      <input placeholder="Song ID" onChange={(e) => setId(e.target.value)} />
      <input
        placeholder="New Title"
        onChange={(e) => setTitle(e.target.value)}
      />
      <button onClick={updateSong}>Update</button>
    </div>
  );
}

export default EditSong;
