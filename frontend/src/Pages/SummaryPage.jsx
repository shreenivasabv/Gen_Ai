import { useLocation, useNavigate } from "react-router-dom";
import SummaryCard from "../components/SummaryCard";
import "../App.css";

export default function SummaryPage() {

  const location = useLocation();
  const navigate = useNavigate();

  const summary = location.state?.summary;

  if (!summary) {

    return (
      <div className="app-container">

        <h2>No summary found</h2>

        <button
          onClick={() => navigate("/")}
        >
          Go Back
        </button>

      </div>
    );
  }

  return (

    <div className="app-container">

      <button
        onClick={() => navigate("/")}
        style={{ marginBottom: "20px" }}
      >
        ← Back
      </button>

      <SummaryCard summary={summary} />

    </div>

  );
}