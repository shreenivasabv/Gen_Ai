import "./SummaryCard.css";

export default function SummaryCard({ summary }) {

  const copySummary = () => {
    navigator.clipboard.writeText(summary);
    alert("Summary copied to clipboard!");
  };

  return (
    <div className="summary-card">

      <h2 className="summary-title">
        📑 Research Paper Summary
      </h2>

      <div className="summary-content">
        {summary}
      </div>

      <div className="summary-actions">

        <button className="copy-btn" onClick={copySummary}>
          Copy Summary
        </button>

        <button
          className="download-btn"
          onClick={() => {

            const blob = new Blob([summary], { type: "text/plain" });
            const url = URL.createObjectURL(blob);

            const a = document.createElement("a");
            a.href = url;
            a.download = "research-summary.txt";
            a.click();
          }}
        >
          Download
        </button>

      </div>

    </div>
  );
}