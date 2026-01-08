import { useState } from "react";

export default function NoteForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const [titleError, setTitleError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!title.trim()) {
      setTitleError("Title cannot be empty.");
      return;
    }

    onAdd({
      id: crypto.randomUUID(),
      title,
      description,
    });

    setTitle("");
    setDescription("");
    setTitleError("");
  };

  const handleTitleChange = (e) => {
    const value = e.target.value;
    setTitle(value);

    // Remove error as soon as input becomes valid
    if (value.trim()) {
      setTitleError("");
    }
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <h2>Add Note</h2>

      {/* TITLE FIELD */}
      <label>Title</label>
      <input
        type="text"
        placeholder="Enter Title"
        value={title}
        onChange={handleTitleChange}
        onBlur={() => {
          if (!title.trim()) setTitleError("Title cannot be empty.");
        }}
      />

      {/* ERROR BELOW INPUT */}
      {titleError && <p className="error">{titleError}</p>}

      {/* DESCRIPTION FIELD - OPTIONAL */}
      <label>Description</label>
      <textarea
        placeholder="Enter Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      {/* SUBMIT BUTTON DISABLED IF TITLE EMPTY */}
      <button type="submit" disabled={!title.trim()}>
        Submit
      </button>
    </form>
  );
}
