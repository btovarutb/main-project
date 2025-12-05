import React from "react";
import "./ExperienceSelector.css";
import cotecmarLogo from "../images/cotecmar-logo.png";
import { FaShip, FaCog, FaAnchor, FaWater, FaMoon, FaSun, FaInfoCircle, FaArrowLeft } from "react-icons/fa";

const ExperienceSelector = ({ onExperienceSelect, onViewDetails, onBackToManager, darkMode, onToggleDarkMode }) => {
  const experiences = [
    {
      id: "bridge",
      title: "Puente de Gobierno",
      description: "Explora el área de control principal del barco",
      image: "/src/images/PuenteDeGobierno.jpg",
      icon: FaShip,
    },
    {
      id: "engine-room",
      title: "Cuarto de Máquinas",
      description: "Descubre el corazón mecánico del barco",
      image: "/src/images/CuartoMaquinasCostadoBabor.jpg",
      icon: FaCog,
    },
    {
      id: "deck",
      title: "Cubierta Principal",
      description: "Recorre las áreas de trabajo al aire libre",
      image: "/src/images/CubiertaPrincipalCostadoBabor.jpg",
      icon: FaAnchor,
    },
    {
      id: "bow",
      title: "Proa",
      description: "Explora la parte frontal del barco",
      image: "/src/images/ProaCostadoBabor.jpg",
      icon: FaWater,
    },
  ];

  return (
    <div className="experience-selector">
      {onBackToManager && (
        <button className="back-to-manager-btn" onClick={onBackToManager} title="Volver a proyectos">
          <FaArrowLeft /> Proyectos
        </button>
      )}
      
      <button className="dark-mode-toggle" onClick={onToggleDarkMode} title={darkMode ? "Modo claro" : "Modo oscuro"}>
        {darkMode ? <FaSun /> : <FaMoon />}
      </button>
      
      <button className="view-details-btn" onClick={onViewDetails} title="Ver detalles del proyecto">
        <FaInfoCircle /> Detalles del Proyecto
      </button>
      
      <div className="experience-header">
        <div className="logo-container">
          <img
            src={cotecmarLogo}
            alt="COTECMAR Logo"
            className="cotecmar-logo"
          />
        </div>
        <h1>COTECMAR</h1>
        <h2>RSD Tug 2513 Electric</h2>
        <p>Selecciona una experiencia para comenzar tu recorrido virtual</p>
      </div>

      <div className="experience-grid">
        {experiences.map((experience) => {
          const IconComponent = experience.icon;
          return (
            <div
              key={experience.id}
              className="experience-card"
              onClick={() => onExperienceSelect(experience.id)}
            >
              <div className="experience-content">
                <div className="experience-icon">
                  <IconComponent />
                </div>
                <h3>{experience.title}</h3>
                <p>{experience.description}</p>
              </div>
              <div className="experience-overlay">
                <span>Explorar</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="experience-footer">
        <p>Powered by COTECMAR</p>
      </div>
    </div>
  );
};

export default ExperienceSelector;
