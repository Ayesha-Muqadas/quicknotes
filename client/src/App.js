import React, { useEffect, useState } from "react";
import axios from "axios";
import ReactQuill from "react-quill";
import { FiMoreVertical } from "react-icons/fi";
import "react-quill/dist/quill.snow.css";
import "./App.css";

const categories = ["Personal", "Ideas", "Work", "Dreams", "Diary"];

function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");
  const [bgColor, setBgColor] = useState("#ffe4ec");
  const [editingNoteId, setEditingNoteId] = useState(null);
  const [showMenu, setShowMenu] = useState(null);
  const [suggestion, setSuggestion] = useState("");

  const fetchNotes = async () => {
    const res = await axios.get("http://localhost:5000/notes");
    setNotes(res.data);
  };

  useEffect(() => {
    fetchNotes();
  }, []);

  useEffect(() => {
    if (content.length > 20) {
      setSuggestion("💡 Tip: Use bullet points or headings to stay organized!");
    } else {
      setSuggestion("");
    }
  }, [content]);

  const handleSave = async () => {
    const noteData = {
      title,
      content,
      category,
      bgColor,
    };

    if (editingNoteId) {
      await axios.put(`http://localhost:5000/notes/${editingNoteId}`, noteData);
    } else {
      await axios.post("http://localhost:5000/notes", noteData);
    }

    setTitle("");
    setContent("");
    setCategory("Personal");
    setBgColor("#ffe4ec");
    setEditingNoteId(null);
    fetchNotes();
  };

  const handleEdit = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setBgColor(note.bgColor);
    setEditingNoteId(note._id);
  };

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/notes/${id}`);
    fetchNotes();
  };

  return (
    <div className="app">
      <h1>💗 QuickNotes Dashboard 💗</h1>
      <p className="intro">
        Welcome! Your cute lil' space for brain dumps, goals & ideas ✨
      </p>

      <div className="note-form">
        <input
          placeholder="Note title 💌"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <ReactQuill
          theme="snow"
          value={content}
          onChange={setContent}
          className="quill-editor"
        />

        {suggestion && <small className="suggestion">{suggestion}</small>}

        <div className="form-row">
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {categories.map((cat) => (
              <option key={cat}>{cat}</option>
            ))}
          </select>

          <div className="color-picker">
            <label>Color 🎨</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
            />
          </div>
        </div>

        <button onClick={handleSave}>
          {editingNoteId ? "Save Changes 💾" : "Add Note 📝"}
        </button>
      </div>

      <div className="notes-container">
        {notes.map((note) => (
          <div key={note._id} className="note-card" style={{ backgroundColor: note.bgColor }}>
            <div className="note-header">
              <strong>{note.title}</strong>
              <FiMoreVertical
                className="menu-icon"
                onClick={() => setShowMenu(showMenu === note._id ? null : note._id)}
              />
              {showMenu === note._id && (
                <div className="menu">
                  <button onClick={() => handleEdit(note)}>Edit</button>
                  <button onClick={() => handleDelete(note._id)}>Delete</button>
                </div>
              )}
            </div>
            <div
              className="note-content"
              dangerouslySetInnerHTML={{ __html: note.content }}
            ></div>
            <div className="note-category">{note.category}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
