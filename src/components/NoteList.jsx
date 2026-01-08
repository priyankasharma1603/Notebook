import NoteItem from "./NoteItem";
import EmptyState from "./EmptyState";

export default function NoteList({ notes, onDelete }) {
  if (notes.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="note-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          note={note}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
