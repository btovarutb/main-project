import { useEffect, useState } from "react";
import rotateAnim from "../images/rotate.png";
import "../styles/RotateWarning.css";

const RotateWarning = () => {
  const [isPortrait, setIsPortrait] = useState(
    window.matchMedia("(orientation: portrait)").matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(orientation: portrait)");

    const updateOrientation = (e) => {
      setIsPortrait(e.matches);
    };

    mediaQuery.addEventListener("change", updateOrientation);
    return () => {
      mediaQuery.removeEventListener("change", updateOrientation);
    };
  }, []);

  if (!isPortrait) return null;

  return (
    <div className="rotate-warning">
      <div className="rotate-content">
        <img
          src={rotateAnim}
          alt="Gira tu dispositivo"
          className="rotate-icon"
        />
        <h1 className="rotate-title">Gira tu dispositivo</h1>
        <p className="rotate-text">
          Para disfrutar mejor del recorrido 360° del barco
        </p>
        <span className="cotecmar-brand">COTECMAR</span>
      </div>
    </div>
  );
};

export default RotateWarning;
