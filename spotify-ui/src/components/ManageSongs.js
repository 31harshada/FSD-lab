import { useState, useEffect } from "react";
import axios from "axios";

const API = "http://localhost:5000/songs";

const inputStyle = {
  background: "#1a1a1a",
  border: "1px solid #333",
  borderRadius: "6px",
  color: "#fff",
  padding: "10px 14px",
  fontSize: "14px",
  width: "100%",
  boxSizing: "border-box",
  outline: "none",
  transition: "border-color 0.2s",
};

const labelStyle = {
  fontSize: "12px",
  color: "#aaa",
  marginBottom: "4px",
  display: "block",
  textTransform: "uppercase",
  letterSpacing: "0.06em",
};

function Field({ label, name, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: "12px" }}>
      <label style={labelStyle}>{label}</label>
      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={inputStyle}
        onFocus={(e) => (e.target.style.borderColor = "#1db954")}
        onBlur={(e) => (e.target.style.borderColor = "#333")}
      />
    </div>
  );
}

function SectionHeader({ title, subtitle }) {
  return (
    <div style={{ marginBottom: "20px" }}>
      <h2
        style={{ color: "#fff", fontSize: "22px", fontWeight: 700, margin: 0 }}
      >
        {title}
      </h2>
      {subtitle && (
        <p style={{ color: "#aaa", fontSize: "13px", marginTop: "4px" }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}

function AddSong({ onAdded }) {
  const [form, setForm] = useState({
    title: "",
    artist: "",
    album: "",
    duration: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleAdd = async () => {
    if (!form.title || !form.artist) {
      setMsg({ type: "error", text: "Title and Artist are required." });
      return;
    }
    setLoading(true);
    try {
      await axios.post(`${API}/add`, form);
      setMsg({ type: "success", text: `"${form.title}" added successfully!` });
      setForm({ title: "", artist: "", album: "", duration: "" });
      onAdded();
    } catch {
      setMsg({
        type: "error",
        text: "Failed to add song. Is the backend running?",
      });
    }
    setLoading(false);
    setTimeout(() => setMsg(null), 3000);
  };

  return (
    <div>
      <SectionHeader
        title="Add Song"
        subtitle="Add a new track to your library"
      />
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "0 16px",
        }}
      >
        <Field
          label="Title *"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="e.g. Blinding Lights"
        />
        <Field
          label="Artist *"
          name="artist"
          value={form.artist}
          onChange={handleChange}
          placeholder="e.g. The Weeknd"
        />
        <Field
          label="Album"
          name="album"
          value={form.album}
          onChange={handleChange}
          placeholder="e.g. After Hours"
        />
        <Field
          label="Duration"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          placeholder="e.g. 3:22"
        />
      </div>
      {msg && (
        <div
          style={{
            padding: "10px 14px",
            borderRadius: "6px",
            fontSize: "13px",
            marginBottom: "12px",
            background: msg.type === "success" ? "#0d2b1a" : "#2b0d0d",
            color: msg.type === "success" ? "#1db954" : "#ff5555",
            border: `1px solid ${msg.type === "success" ? "#1db954" : "#ff5555"}`,
          }}
        >
          {msg.text}
        </div>
      )}
      <button
        onClick={handleAdd}
        disabled={loading}
        style={{
          background: loading ? "#555" : "#1db954",
          color: "#000",
          border: "none",
          borderRadius: "20px",
          padding: "10px 28px",
          fontWeight: 700,
          fontSize: "14px",
          cursor: loading ? "not-allowed" : "pointer",
          transition: "transform 0.1s",
        }}
        onMouseEnter={(e) =>
          !loading && (e.target.style.transform = "scale(1.03)")
        }
        onMouseLeave={(e) => (e.target.style.transform = "scale(1)")}
      >
        {loading ? "Adding..." : "Add Song"}
      </button>
    </div>
  );
}

function SongTable({ songs, onDelete, onEdit }) {
  if (songs.length === 0) {
    return (
      <div
        style={{
          textAlign: "center",
          padding: "48px 0",
          color: "#555",
          border: "1px dashed #333",
          borderRadius: "8px",
        }}
      >
        <div style={{ fontSize: "32px", marginBottom: "8px" }}>🎵</div>
        <p style={{ margin: 0 }}>No songs yet. Add your first track above!</p>
      </div>
    );
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: "14px" }}
      >
        <thead>
          <tr style={{ borderBottom: "1px solid #333" }}>
            {["#", "Title", "Artist", "Album", "Duration", "Actions"].map(
              (h) => (
                <th
                  key={h}
                  style={{
                    padding: "10px 12px",
                    textAlign: "left",
                    color: "#aaa",
                    fontSize: "11px",
                    textTransform: "uppercase",
                    letterSpacing: "0.08em",
                    fontWeight: 600,
                  }}
                >
                  {h}
                </th>
              ),
            )}
          </tr>
        </thead>
        <tbody>
          {songs.map((s, i) => (
            <tr
              key={s._id}
              style={{
                borderBottom: "1px solid #1a1a1a",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.background = "#111")}
              onMouseLeave={(e) =>
                (e.currentTarget.style.background = "transparent")
              }
            >
              <td style={{ padding: "12px", color: "#555", width: "36px" }}>
                {i + 1}
              </td>
              <td style={{ padding: "12px", color: "#fff", fontWeight: 500 }}>
                {s.title}
              </td>
              <td style={{ padding: "12px", color: "#ccc" }}>{s.artist}</td>
              <td style={{ padding: "12px", color: "#888" }}>
                {s.album || "—"}
              </td>
              <td style={{ padding: "12px", color: "#888" }}>
                {s.duration || "—"}
              </td>
              <td style={{ padding: "12px" }}>
                <button
                  onClick={() => onEdit(s)}
                  style={{
                    background: "transparent",
                    border: "1px solid #444",
                    color: "#ccc",
                    borderRadius: "4px",
                    padding: "4px 12px",
                    cursor: "pointer",
                    fontSize: "12px",
                    marginRight: "6px",
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(s._id, s.title)}
                  style={{
                    background: "transparent",
                    border: "1px solid #5a1a1a",
                    color: "#ff5555",
                    borderRadius: "4px",
                    padding: "4px 12px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function EditModal({ song, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: song.title || "",
    artist: song.artist || "",
    album: song.album || "",
    duration: song.duration || "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = async () => {
    setLoading(true);
    try {
      await axios.put(`${API}/update/${song._id}`, form);
      onSaved();
      onClose();
    } catch {
      alert("Update failed.");
    }
    setLoading(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(0,0,0,0.75)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
      }}
    >
      <div
        style={{
          background: "#181818",
          border: "1px solid #333",
          borderRadius: "12px",
          padding: "28px",
          width: "480px",
          maxWidth: "90vw",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <h3 style={{ color: "#fff", margin: 0, fontSize: "18px" }}>
            Edit Song
          </h3>
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "#aaa",
              cursor: "pointer",
              fontSize: "20px",
            }}
          >
            ×
          </button>
        </div>
        <Field
          label="Title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Song title"
        />
        <Field
          label="Artist"
          name="artist"
          value={form.artist}
          onChange={handleChange}
          placeholder="Artist name"
        />
        <Field
          label="Album"
          name="album"
          value={form.album}
          onChange={handleChange}
          placeholder="Album name"
        />
        <Field
          label="Duration"
          name="duration"
          value={form.duration}
          onChange={handleChange}
          placeholder="e.g. 3:22"
        />
        <div style={{ display: "flex", gap: "10px", marginTop: "8px" }}>
          <button
            onClick={handleSave}
            disabled={loading}
            style={{
              flex: 1,
              background: "#1db954",
              color: "#000",
              border: "none",
              borderRadius: "20px",
              padding: "10px",
              fontWeight: 700,
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            {loading ? "Saving..." : "Save Changes"}
          </button>
          <button
            onClick={onClose}
            style={{
              flex: 1,
              background: "transparent",
              color: "#ccc",
              border: "1px solid #444",
              borderRadius: "20px",
              padding: "10px",
              cursor: "pointer",
              fontSize: "14px",
            }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ManageSongs({ onRefresh }) {
  const [songs, setSongs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editSong, setEditSong] = useState(null);
  const [search, setSearch] = useState("");

  const fetchSongs = async () => {
    try {
      const res = await axios.get(`${API}/view`);
      setSongs(res.data);
    } catch {
      setSongs([]);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchSongs();
  }, []);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Delete "${title}"?`)) return;
    await axios.delete(`${API}/delete/${id}`);
    fetchSongs();
    onRefresh();
  };

  const handleAdded = () => {
    fetchSongs();
    onRefresh();
  };
  const handleSaved = () => {
    fetchSongs();
    onRefresh();
  };

  const filtered = songs.filter(
    (s) =>
      s.title?.toLowerCase().includes(search.toLowerCase()) ||
      s.artist?.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <main
      style={{
        flex: 1,
        background: "linear-gradient(180deg, #1a1a2e 0%, #0d0d0d 300px)",
        minHeight: "100vh",
        padding: "32px 40px 120px",
        overflowY: "auto",
      }}
    >
      {editSong && (
        <EditModal
          song={editSong}
          onClose={() => setEditSong(null)}
          onSaved={handleSaved}
        />
      )}

      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "16px",
          marginBottom: "40px",
        }}
      >
        <div
          style={{
            width: "52px",
            height: "52px",
            background: "#1db954",
            borderRadius: "12px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "24px",
          }}
        >
          🎵
        </div>
        <div>
          <h1
            style={{
              color: "#fff",
              margin: 0,
              fontSize: "28px",
              fontWeight: 800,
            }}
          >
            Library Manager
          </h1>
          <p style={{ color: "#aaa", margin: 0, fontSize: "14px" }}>
            {songs.length} {songs.length === 1 ? "song" : "songs"} in your
            database
          </p>
        </div>
      </div>

      {/* Add Song Section */}
      <div
        style={{
          background: "#111",
          border: "1px solid #222",
          borderRadius: "12px",
          padding: "28px",
          marginBottom: "28px",
        }}
      >
        <AddSong onAdded={handleAdded} />
      </div>

      {/* Songs Table Section */}
      <div
        style={{
          background: "#111",
          border: "1px solid #222",
          borderRadius: "12px",
          padding: "28px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
          }}
        >
          <div>
            <h2
              style={{
                color: "#fff",
                fontSize: "20px",
                fontWeight: 700,
                margin: 0,
              }}
            >
              All Songs
            </h2>
            <p style={{ color: "#aaa", fontSize: "13px", margin: "4px 0 0" }}>
              Click Edit to modify or Delete to remove a track
            </p>
          </div>
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search songs..."
            style={{ ...inputStyle, width: "220px" }}
          />
        </div>

        {loading ? (
          <p style={{ color: "#555", textAlign: "center", padding: "32px" }}>
            Loading songs...
          </p>
        ) : (
          <SongTable
            songs={filtered}
            onDelete={handleDelete}
            onEdit={setEditSong}
          />
        )}
      </div>
    </main>
  );
}
