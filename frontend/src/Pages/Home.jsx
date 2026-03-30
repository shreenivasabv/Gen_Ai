import { useState } from "react";
import { useNavigate } from "react-router-dom";
import UploadBox from "../components/UploadBox";
import UrlInput from "../components/UrlInput";
import Loader from "../components/Loader";
import "./Home.css";

export default function Home() {

  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleSummary = (summary) => {
    navigate("/summary", {
      state: { summary }
    });
  };

  return (

    <div className="home-container">

      <div className="hero-section">

        <h1 className="title">
          📚 Research Paper Summarizer
        </h1>

        <p className="subtitle">
          Upload a research paper or paste a URL to generate an AI summary
        </p>

      </div>

      <div className="input-section">

        <div className="card upload-card">

          <h3>Upload PDF</h3>

          <UploadBox
            setSummary={handleSummary}
            setLoading={setLoading}
          />

        </div>

        <div className="card url-card">

          <h3>Paste Research URL</h3>

          <UrlInput
            setSummary={handleSummary}
            setLoading={setLoading}
          />

        </div>  

      </div>

      {loading && <Loader />}

    </div>

  );
}