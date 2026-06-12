import { useState, useEffect } from "react";

function Notes() {
  const [note, setNote] = useState("");
  const [notesList, setNotesList] = useState(
    JSON.parse(localStorage.getItem("notes")) || []
  );

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notesList));
  }, [notesList]);

  const addNote = () => {
    if (note.trim() === "") return;
    setNotesList([...notesList, note]);
    setNote("");
  };

  const deleteNote = (index) => {
    setNotesList(notesList.filter((_, i) => i !== index));
  };

  return (
    <div className="card">
      <h3>Notes</h3>

      <input value={note} onChange={(e) => setNote(e.target.value)} />
      <button onClick={addNote}>Add</button>

      <ul>
        {notesList.map((n, i) => (
          <li key={i}>
            {n}
            <button onClick={() => deleteNote(i)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Notes;