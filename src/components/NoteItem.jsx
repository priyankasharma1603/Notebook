export default function NoteItem({ note, onDelete }) {
  return (
    <div className="note-item">
      
      {/* LEFT SIDE CONTENT */}
      <div className="note-text">
        <h3>{note.title}</h3>
        <p>{note.description || "—"}</p>
      </div>

      {/* RIGHT SIDE DELETE BUTTON */}
<button
  className="delete-btn"
  onClick={() => onDelete(note.id)}
  aria-label="Delete Note"
>
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="22" 
    height="22" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="red"        /* 🔴 red color */
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round"
  >
    <polyline points="3 6 5 6 21 6"></polyline>
    <path d="M19 6l-1 14H6L5 6"></path>
    <path d="M10 11v6"></path>
    <path d="M14 11v6"></path>
    <path d="M9 6V4h6v2"></path>
  </svg>
</button>


    </div>
  );
}
