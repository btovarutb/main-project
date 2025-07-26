import { useState } from "react";
import "../styles/CustomHotspot.css";

export default function CustomHotspot({ previewImage, label }) {
  const [isActive, setActive] = useState(false);

  return (
    <div
      className={`hotSpotElementCustom ${isActive ? "active" : ""}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onTouchStart={() => setActive(true)}
      onTouchEnd={() => setActive(false)}
    >
      {/* Punto rojo base visible siempre */}
      <div className="hotspot-circle" />

      {/* Imagen preview (hover o tap) */}
      <img className="hotspot-preview" src={previewImage || ""} alt="Preview" />

      {/* Texto */}
      <div className="hotspot-label">{label}</div>
    </div>
  );
}
