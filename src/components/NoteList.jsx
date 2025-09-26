import React from "react";
import { Link } from "react-router-dom";

function NoteList({ notes, onDelete, onArchive, onUnarchive }) {
  if (!notes || notes.length === 0) return <p>Tidak ada catatan</p>;

  return (
    <ul>
      {notes.map((note) => (
        <li key={note.id}>
          <Link to={`/notes/${note.id}`}>
            <h3>{note.title}</h3>
          </Link>
          <p>{new Date(note.createdAt).toLocaleDateString()}</p>
          <p>{note.body}</p>

          <button onClick={() => onDelete(note.id)}>Hapus</button>
          {note.archived ? (
            <button onClick={() => onUnarchive(note.id)}>Unarchive</button>
          ) : (
            <button onClick={() => onArchive(note.id)}>Archive</button>
          )}
        </li>
      ))}
    </ul>
  );
}

export default NoteList;
