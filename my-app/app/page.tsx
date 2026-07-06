'use client';

import { useEffect, useState } from "react";

export default function Home() {
  type note = {
    id: number,
    title: string,
    content: string,
  };
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [notes, setNotes] = useState<note[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);
  

  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);


  const createId = () => {
    return Math.floor(Math.random() * 1000000);
  };

  const addNote = () => {
    if(
      title.trim() === "" && 
      content.trim() === ""
    )
      return;
    if (editingId !== null) {
      const updatedNotes = notes.map((note) =>
        note.id === editingId
          ? { ...note, title, content }
          : note
      );
      setNotes(updatedNotes);
      setEditingId(null);

    } else{

      const NewNote = {
        id: createId(),
        title,
        content,
      };
      setNotes([NewNote,...notes]);

    };
    setTitle("");
    setContent("");

  };

  const deleteNote = (id: number) => {
    const confirmationAlert = confirm("Delete Note?")
    if(!confirmationAlert) return;

    const updated = notes.filter((note) => note.id !== id);
    setNotes(updated)
  };
  const editNote = (note: note) => {
    setTitle(note.title);
    setContent(note.content);
    setEditingId(note.id);
  };
  


  return (
    <main style={styles.container}>
      <h1>My Notes</h1>

      
      <input 
        type="text"
        placeholder="title"
        value={title}
        style={styles.input}
        onChange={(e) => setTitle(e.target.value)}  />
      <br />

      <textarea 
        placeholder="content"
        value={content}
        style={styles.textarea}
        onChange={(e) => setContent(e.target.value)}  />
      <br />

      <button 
        style={styles.button}
        onClick={addNote}>Add Note</button>

      <div style={styles.notesContainer}>
        {notes.map((note) => 
        <div 
          key={note.id}
          style={styles.noteCard}>
          <h2>{note.title}</h2>
          <p>{note.content}</p>

          <button 
          style={styles.deleteButton}
          onClick={() => deleteNote(note.id)}>Delete</button>
          <br />
          <button 
          style={styles.editButton}
          onClick={() => editNote(note)}>Edit</button>
        </div>
        )}
      </div>
    </main>
  );
}

const styles = {
  container: {
    maxWidth: "700px",
    fontFamily: "Arial",
    padding: "20px",
    margin: "40px 0",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },

  textarea: {
    width: "100%",
    height: "120px",
    padding: "10px",
    marginBottom: "10px",
  },

  button: {
    padding: "10px 20px",
    cursor: "pointer",
    marginBottom: "20px",
    background: "blue",
    color: "white"
  },

  notesContainer: {
    display: "grid",
    gap: "15px",
  },

  noteCard: {
    border: "1px solid #ccc",
    borderRadius: "10px",
    padding: "15px",
  },

  deleteButton: {
    background: "red",
    color: "white",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
  },

  editButton: {
  background: "green",
  color: "white",
  border: "none",
  padding: "8px 12px",
  cursor: "pointer",
  marginRight: "10px",
},
};
