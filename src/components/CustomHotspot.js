import React, { useState } from "react";
import "./CustomHotspot.css";

export default function CustomHotspot({ previewImage, label, type = "move" }) {
  const [isActive, setActive] = useState(false);

  // Determinar las clases según el tipo de hotspot
  const hotspotClass = type === "info" ? "hotSpotElement" : "moveScene";

  return (
    <div
      className={`hotSpotElementCustom ${
        type === "info" ? "info-hotspot" : "move-hotspot"
      } ${isActive ? "active" : ""}`}
      onMouseEnter={() => setActive(true)}
      onMouseLeave={() => setActive(false)}
      onTouchStart={() => setActive(true)}
      onTouchEnd={() => setActive(false)}
    >
      {/* Hotspot base con las clases correctas */}
      <div className={hotspotClass}>
        <div className="out">
          <div className="in"></div>
        </div>
      </div>

      {/* Flecha indicadora - solo para hotspots de movimiento con preview */}
      {previewImage && type === "move" && <div className="hotspot-arrow"></div>}

      {/* Imagen preview */}
      {previewImage && (
        <img
          className="hotspot-preview"
          src={previewImage}
          alt={label || "Preview"}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      )}

      {/* Texto del destino */}
      {label && <div className="hotspot-label">{label}</div>}
    </div>
  );
}
