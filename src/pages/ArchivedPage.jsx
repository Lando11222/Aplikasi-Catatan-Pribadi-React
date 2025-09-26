import React from "react";
import NoteList from "../components/NoteList";
import { Link } from "react-router-dom";

function ArchivedPage({ notes, onUnarchive, onDelete }) {
  const archivedNotes = notes.filter((note) => note.archived);

  if (archivedNotes.length === 0) {
    return (
      <div className="archived-page-empty">
        <p>Arsip Kosong</p>
        <Link className="back-button" to="/">
          Kembali ke Daftar Catatan
        </Link>
      </div>
    );
  }
  return (
    <div>
      <h1>Catatan Arsip</h1>
      <NoteList
        notes={archivedNotes}
        onDelete={onDelete}
        onUnarchive={onUnarchive}
      />
    </div>
  );
}

export default ArchivedPage;
