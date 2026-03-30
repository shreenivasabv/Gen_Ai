import { useEffect, useState } from "react";
import "./Loader.css";

export default function Loader() {

  const [dots, setDots] = useState("");

  useEffect(() => {

    const interval = setInterval(() => {

      setDots((prev) => {
        if (prev.length >= 3) return "";
        return prev + ".";
      });

    }, 500);

    return () => clearInterval(interval);

  }, []);

  return (
    <div className="loader-container">

      <div className="loader"></div>

      <p className="loader-text">
        Analyzing Research Paper{dots}
      </p>

    </div>
  );
}