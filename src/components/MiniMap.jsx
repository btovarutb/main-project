import React, { useState } from "react";
import planV1 from "../images/planoV1.png";
import planV2 from "../images/planoV2.png";
import MiniHotspot from "./MiniHotspot";
import { HOTSPOTS_PLAN_V1, HOTSPOTS_PLAN_V2 } from "../data/hotspostData";
import "../styles/MiniMap.css";

const MiniMap = ({ onHotspotClick, currentSceneKey }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activePlan, setActivePlan] = useState("planV1");

  const hotspots =
    activePlan === "planV1" ? HOTSPOTS_PLAN_V1 : HOTSPOTS_PLAN_V2;
  const planImage = activePlan === "planV1" ? planV1 : planV2;

  return (
    <>
      {!isOpen && (
        <button
          className="toggle-map-button"
          onClick={() => setIsOpen(true)}
          title="Abrir plano"
        >
          🗺️
        </button>
      )}

      <div className={`mini-map-container ${isOpen ? "open" : "closed"}`}>
        <div className="map-wrapper">
          <img src={planImage} alt="Plano del barco" className="map-image" />
          {hotspots.map(({ key, top, left, title }) => (
            <MiniHotspot
              key={key}
              top={top}
              left={left}
              title={title}
              isActive={currentSceneKey === key}
              onClick={() => onHotspotClick(key)}
            />
          ))}
        </div>

        <div className="map-switch-buttons">
          <button
            className={`switch-button ${
              activePlan === "planV1" ? "active" : ""
            }`}
            onClick={() => setActivePlan("planV1")}
          >
            plano sup
          </button>
          <button
            className={`switch-button ${
              activePlan === "planV2" ? "active" : ""
            }`}
            onClick={() => setActivePlan("planV2")}
          >
            plano inf
          </button>
        </div>

        <button
          className="close-map-button"
          onClick={() => setIsOpen(false)}
          title="Cerrar"
        >
          ✖
        </button>
      </div>
    </>
  );
};

export default MiniMap;
