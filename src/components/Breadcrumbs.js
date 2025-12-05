import React from "react";
import { FaHome, FaBuilding, FaShip, FaWater, FaCog, FaWrench, FaMapMarkerAlt, FaArrowLeft } from "react-icons/fa";
import "./Breadcrumbs.css";

const Breadcrumbs = ({ currentScene, onNavigate, onBackToSelector }) => {
  // Mapeo de escenas a información de navegación
  const sceneInfo = {
    insideOne: {
      name: "Puente de Gobierno",
      area: "Superestructura",
      level: 1,
    },
    insideTwo: {
      name: "Cubierta Bote Crujia Proa",
      area: "Cubierta",
      level: 2,
    },
    insideThree: {
      name: "Cubierta Bote Crujia Proa Babor",
      area: "Cubierta",
      level: 2,
    },
    insideFour: { name: "Proa Costado Babor", area: "Proa", level: 2 },
    insideFive: { name: "Proa Costado Estribor", area: "Proa", level: 2 },
    insideSix: {
      name: "Cubierta Principal Costado Babor",
      area: "Cubierta",
      level: 2,
    },
    insideSeven: {
      name: "Cubierta Principal Costado Estribor",
      area: "Cubierta",
      level: 2,
    },
    insideEight: { name: "Cubierta De Trabajo", area: "Cubierta", level: 2 },
    insideNine: {
      name: "Cabrestante Costado Babor",
      area: "Equipos",
      level: 2,
    },
    insideTen: {
      name: "Cabrestante Costado Estribor",
      area: "Equipos",
      level: 2,
    },
    insideEleven: {
      name: "Cubierta Bote Costado Babor Proa",
      area: "Cubierta",
      level: 2,
    },
    insideTwelve: {
      name: "Cubierta Bote Costado Babor",
      area: "Cubierta",
      level: 2,
    },
    insideThirteen: {
      name: "Cuarto de Maquinas Costado Babor Popa",
      area: "Maquinaria",
      level: 2,
    },
    insideFourteen: {
      name: "Cuarto de Maquinas Costado Babor Proa",
      area: "Maquinaria",
      level: 2,
    },
    insideFifteen: {
      name: "Cubierta Superior Cuarto De Maquinas",
      area: "Maquinaria",
      level: 2,
    },
    insideSixteen: {
      name: "Cuarto De Maquinas Costado Estribor",
      area: "Maquinaria",
      level: 2,
    },
    insideSeventeen: {
      name: "Servo Motor Crujia",
      area: "Maquinaria",
      level: 2,
    },
    insideEighteen: {
      name: "Servo Motor Costado Babor",
      area: "Maquinaria",
      level: 2,
    },
    insideNineteen: {
      name: "Servo Motor Costado Estribor",
      area: "Maquinaria",
      level: 2,
    },
  };

  const currentInfo = sceneInfo[currentScene];
  if (!currentInfo) return null;

  const getAreaIcon = (area) => {
    const icons = {
      Superestructura: <FaBuilding />,
      Cubierta: <FaShip />,
      Proa: <FaWater />,
      Equipos: <FaCog />,
      Maquinaria: <FaWrench />,
    };
    return icons[area] || <FaMapMarkerAlt />;
  };

  return (
    <div className="breadcrumbs">
      <button className="back-button-breadcrumb" onClick={onBackToSelector} title="Volver al selector">
        <FaArrowLeft />
        <span>Volver</span>
      </button>
      <div className="breadcrumb-separator">|</div>
      <div className="breadcrumb-item" onClick={() => onNavigate("home")}>
        <span className="breadcrumb-icon"><FaHome /></span>
        <span>Inicio</span>
      </div>
      <div className="breadcrumb-separator">›</div>
      <div className="breadcrumb-item">
        <span className="breadcrumb-icon">{getAreaIcon(currentInfo.area)}</span>
        <span>{currentInfo.area}</span>
      </div>
      <div className="breadcrumb-separator">›</div>
      <div className="breadcrumb-item current">
        <span className="breadcrumb-icon"><FaMapMarkerAlt /></span>
        <span>{currentInfo.name}</span>
      </div>
    </div>
  );
};

export default Breadcrumbs;
