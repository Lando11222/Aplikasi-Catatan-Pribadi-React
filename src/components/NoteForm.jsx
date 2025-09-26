import React from "react";
import { useNavigate } from "react-router-dom";

function NoteFormWrapper(props) {
  const navigate = useNavigate();

  const navigateToHome = () => {
    navigate("/");
  };

  return <NoteForm {...props} navigateToHome={navigateToHome} />;
}

class NoteForm extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      title: "",
      body: "",
    };

    this.onInputHandler = this.onInputHandler.bind(this);
  }

  handleChangeTitle = (e) => {
    this.setState({ title: e.target.value });
  };

  onInputHandler(event) {
    this.setState({ body: event.target.innerHTML });
  }

  handleSubmit = (e) => {
    e.preventDefault();
    const { title, body } = this.state;

    if (!title && !body) return;

    this.props.addNote({ title, body });

    this.setState({ title: "", body: "" });

    if (this.props.navigateToHome) this.props.navigateToHome();
  };

  render() {
    const { title } = this.state;

    return (
      <form onSubmit={this.handleSubmit}>
        <input
          type="text"
          placeholder="judul"
          value={title}
          onChange={this.handleChangeTitle}
        />
        <div
          className="add-new-page__input__body"
          data-placeholder="isi catatan..."
          contentEditable
          onInput={this.onInputHandler}
        />
        <button type="submit">Tambah Catatan</button>
      </form>
    );
  }
}

export default NoteFormWrapper;
