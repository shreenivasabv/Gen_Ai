import { useDropzone } from "react-dropzone";
import axios from "axios";
import { useState } from "react";
import "./UploadBox.css";

export default function UploadBox({ setSummary }) {

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  const onDrop = (acceptedFiles) => {
    if (acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
    }
  };

  const handleSummarize = async () => {

    if (!file) {
      alert("Please upload a PDF first");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {

      setLoading(true);

      const res = await axios.post(
  "http://localhost:5000/api/summarize/pdf",
  formData,
  {
    headers: {
      "Content-Type": "multipart/form-data"
    }
  }
);
      setSummary(res.data.summary);

    } catch (err) {

      console.error(err);
      alert("Error summarizing PDF");

    } finally {

      setLoading(false);
    }
  };

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"]
    },
    multiple: false
  });

  return (

    <div className="upload-container">

      <div {...getRootProps()} className="upload-box">

        <input {...getInputProps()} />

        {!file && <p>📄 Drag & Drop Research Paper PDF</p>}

        {file && (
          <p className="file-name">
            ✅ Selected: {file.name}
          </p>
        )}

      </div>

      <button
        className="summarize-btn"
        onClick={handleSummarize}
      >
        {loading ? "Summarizing..." : "Summarize"}
      </button>

    </div>
  );
}