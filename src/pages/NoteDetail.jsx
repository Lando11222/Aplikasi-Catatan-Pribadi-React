import React from "react";
import { useParams, Link } from "react-router-dom";
import parser from "html-react-parser";

function NoteDetail({ notes }) {
  const { id } = useParams();

  
  const note = notes.find((note) => note.id === id);

  if (!note) {
    return (
      <div>
        <p>catatan tidak ditemukan</p>
        <Link to="/">Kembali ke daftar catatan</Link>
      </div>
    );
  }

  return (
    <div className="note-detail">
      <h2>{note.title}</h2>
      <p>{new Date(note.createdAt).toLocaleDateString()}</p>
      <div>{parser(note.body)}</div>

      <Link to="/">Kembali ke daftar catatan</Link>
    </div>
  );
}

export default NoteDetail;
