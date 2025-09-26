import React from "react";
import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import NoteForm from "./NoteForm";
import NoteDetail from "../pages/NoteDetail";
import {
  getAllNotes,
  addNote,
  archiveNote,
  unarchiveNote,
  deleteNote,
} from "../utils";
import ArchivedPage from "../pages/ArchivedPage";
import NotFoundPage from "../pages/NotFoundPage";

class NoteApp extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      notes: getAllNotes(),
    };

    this.onAddNote = this.onAddNote.bind(this);
    this.onArchive = this.onArchive.bind(this);
    this.onUnarchive = this.onUnarchive.bind(this);
    this.onDelete = this.onDelete.bind(this);
  }

  onAddNote({ title, body }) {
    addNote({ title, body });
    this.setState({ notes: getAllNotes() });
  }

  onArchive(id) {
    archiveNote(id);
    this.setState({ notes: getAllNotes() });
  }

  onUnarchive(id) {
    unarchiveNote(id);
    this.setState({ notes: getAllNotes() });
  }

  onDelete(id) {
    deleteNote(id);
    this.setState({ notes: getAllNotes() });
  }

  render() {
    return (
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              notes={this.state.notes}
              onArchive={this.onArchive}
              onUnarchive={this.onUnarchive}
              onDelete={this.onDelete}
            />
          }
        />
        <Route
          path="/notes/new"
          element={<NoteForm addNote={this.onAddNote} />}
        />
        <Route
          path="/notes/:id"
          element={<NoteDetail notes={this.state.notes} />}
        />
        <Route
          path="/archives"
          element={
            <ArchivedPage
              notes={this.state.notes}
              onDelete={this.onDelete}
              onUnarchive={this.onUnarchive}
            />
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    );
  }
}

export default NoteApp;
