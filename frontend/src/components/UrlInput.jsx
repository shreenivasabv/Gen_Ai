import axios from "axios";
import { useState } from "react";
import "./UrlInput.css";

export default function UrlInput({ setSummary }) {

  const [url, setUrl] = useState("");

  const handleSubmit = async () => {

    const res = await axios.post(
      "http://localhost:5000/api/summarize/url",
      { url }
    );

    setSummary(res.data.summary);
  };

  return (
    <div className="url-box">

      <input
        className="url-input"
        type="text"
        placeholder="Paste research paper URL"
        onChange={(e) => setUrl(e.target.value)}
      />

      <button
        className="summarize-btn"
        onClick={handleSubmit}
      >
        Summarize
      </button>

    </div>
  );
}