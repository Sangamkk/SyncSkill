import { useState } from "react";
import "../styles/uploadCard.css";

function UploadCard({ onUpload }) {

  const [title, setTitle] = useState("");
  const [issuer, setIssuer] = useState("");
  const [file, setFile] = useState(null);

  const submitHandler = (e) => {

    e.preventDefault();

    if (!title || !issuer || !file) {

      alert("Please fill all fields.");

      return;

    }

    const formData = new FormData();

    formData.append("title", title);
    formData.append("issuer", issuer);
    formData.append("certificate", file);

    onUpload(formData);

    setTitle("");
    setIssuer("");
    setFile(null);

  };

  return (

    <div className="uploadcard-container">

      <div className="uploadcard-card">

        <h2 className="uploadcard-title">
          Upload Certificate
        </h2>

        <form
          className="uploadcard-form"
          onSubmit={submitHandler}
        >

          <div className="uploadcard-group">

            <label className="uploadcard-label">
              Certificate Title
            </label>

            <input
              className="uploadcard-input"
              type="text"
              placeholder="Enter Certificate Title"
              value={title}
              onChange={(e) =>
                setTitle(e.target.value)
              }
            />

          </div>

          <div className="uploadcard-group">

            <label className="uploadcard-label">
              Issuer
            </label>

            <input
              className="uploadcard-input"
              type="text"
              placeholder="Example: Coursera, AWS"
              value={issuer}
              onChange={(e) =>
                setIssuer(e.target.value)
              }
            />

          </div>

          <div className="uploadcard-group">

            <label className="uploadcard-label">
              Certificate File
            </label>

            <input
              className="uploadcard-file"
              type="file"
              accept=".pdf,.jpg,.jpeg,.png"
              onChange={(e) =>
                setFile(e.target.files[0])
              }
            />

          </div>

          <button
            className="uploadcard-button"
            type="submit"
          >
            Upload Certificate
          </button>

        </form>

      </div>

    </div>

  );

}

export default UploadCard;