import React from "react";
import NoteList from "../components/NoteList";
import { Link, useSearchParams } from "react-router-dom";

function HomePageWrapper({ notes, onArchive, onUnarchive, onDelete }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const keyword = searchParams.get("search") || "";

  function changeSearchParams(keyword) {
    if (keyword) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  }

  return (
    <HomePage
      notes={notes}
      defaultKeyword={keyword}
      keywordChange={changeSearchParams}
      onArchive={onArchive}
      onUnarchive={onUnarchive}
      onDelete={onDelete}
    />
  );
}

class HomePage extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      keyword: props.defaultKeyword || "",
    };

    this.onKeywordChangeHandler = this.onKeywordChangeHandler.bind(this);
  }

  onKeywordChangeHandler(keyword) {
    this.setState({ keyword });
    this.props.keywordChange(keyword);
  }

  render() {
    const { notes, onArchive, onUnarchive, onDelete } = this.props;
    const { keyword } = this.state;

    const filteredNotes = notes.filter((note) =>
      note.title.toLowerCase().includes(keyword.toLowerCase())
    );

    return (
      <div className="homepage">
        <h1>Daftar Catatan</h1>
        <input
          type="text"
          placeholder="Cari catatan..."
          value={keyword}
          onChange={(e) => this.onKeywordChangeHandler(e.target.value)}
        />
        <Link to="/notes/new">+ Tambah Catatan</Link>
        <Link to="/archives">Lihat Arsip</Link>
        <NoteList
          notes={filteredNotes}
          onArchive={onArchive}
          onUnarchive={onUnarchive}
          onDelete={onDelete}
        />
      </div>
    );
  }
}

export default HomePageWrapper;
