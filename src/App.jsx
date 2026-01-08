import { useEffect, useState } from "react";
import { useNotes } from "./hooks/useNotes";
import NoteForm from "./components/NoteForm";
import NoteList from "./components/NoteList";
import Loader from "./components/Loader";


export default function App() {
  const { notes, addNote, deleteNote } = useNotes();
  const [loading, setLoading] = useState(true);

  // Loader simulation (1.5s)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="container">
      <h1>📝 Notes App</h1>

      <NoteForm onAdd={addNote} />

      {loading ? (
        <Loader />
      ) : (
        <NoteList notes={notes} onDelete={deleteNote} />
      )}
    </div>
  );
}
