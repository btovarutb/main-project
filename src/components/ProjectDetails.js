import React, { useMemo } from "react";
import { FaShip, FaImage, FaMapMarkerAlt, FaInfoCircle, FaCog, FaArrowLeft, FaFileAlt } from "react-icons/fa";
import "./ProjectDetails.css";
import dataScene from "../helpers/dataScene";
import hotspotContent from "../helpers/hotspotContent";

const ProjectDetails = ({ onBack }) => {
  // Analizar el proyecto actual
  const projectStats = useMemo(() => {
    const scenes = Object.entries(dataScene);
    const totalScenes = scenes.length;
    
    let navigationHotspots = 0;
    let infoHotspots = 0;
    let elementHotspots = 0;
    
    scenes.forEach(([key, scene]) => {
      if (scene.hotSpots) {
        Object.values(scene.hotSpots).forEach(hotspot => {
          if (hotspot.cssClass === "moveScene") navigationHotspots++;
          else if (hotspot.cssClass === "hotSpotElement") elementHotspots++;
          else if (hotspot.cssClass === "infoHotspot") infoHotspots++;
        });
      }
    });
    
    const totalHotspots = navigationHotspots + infoHotspots + elementHotspots;
    const contentItems = Object.keys(hotspotContent).length;
    
    return {
      totalScenes,
      navigationHotspots,
      infoHotspots,
      elementHotspots,
      totalHotspots,
      contentItems,
      scenes
    };
  }, []);

  // Agrupar escenas por área
  const scenesByArea = useMemo(() => {
    const areas = {
      "Superestructura": [],
      "Cubierta": [],
      "Proa": [],
      "Equipos": [],
      "Maquinaria": []
    };

    Object.entries(dataScene).forEach(([key, scene]) => {
      const title = scene.title;
      if (title.includes("Puente")) {
        areas["Superestructura"].push({ key, ...scene });
      } else if (title.includes("Cubierta") || title.includes("Bote")) {
        areas["Cubierta"].push({ key, ...scene });
      } else if (title.includes("Proa")) {
        areas["Proa"].push({ key, ...scene });
      } else if (title.includes("Cabrestante")) {
        areas["Equipos"].push({ key, ...scene });
      } else if (title.includes("Maquinas") || title.includes("Servo")) {
        areas["Maquinaria"].push({ key, ...scene });
      }
    });

    return areas;
  }, []);

  return (
    <div className="project-details">
      <div className="project-details-header">
        <button className="back-btn" onClick={onBack}>
          <FaArrowLeft /> Volver
        </button>
        <div className="header-content">
          <FaShip className="header-icon" />
          <div>
            <h1>ARC Independiente</h1>
            <p>Patrullero de Costa - COTECMAR</p>
          </div>
        </div>
      </div>

      <div className="project-details-content">
        {/* Estadísticas Generales */}
        <section className="stats-section">
          <h2><FaInfoCircle /> Estadísticas del Proyecto</h2>
          <div className="stats-grid">
            <div className="stat-card">
              <FaImage className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{projectStats.totalScenes}</span>
                <span className="stat-label">Escenas 360°</span>
              </div>
            </div>
            <div className="stat-card">
              <FaMapMarkerAlt className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{projectStats.totalHotspots}</span>
                <span className="stat-label">Hotspots Totales</span>
              </div>
            </div>
            <div className="stat-card">
              <FaCog className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{projectStats.navigationHotspots}</span>
                <span className="stat-label">Navegación</span>
              </div>
            </div>
            <div className="stat-card">
              <FaFileAlt className="stat-icon" />
              <div className="stat-content">
                <span className="stat-number">{projectStats.contentItems}</span>
                <span className="stat-label">Contenidos</span>
              </div>
            </div>
          </div>
        </section>

        {/* Desglose por Tipo de Hotspot */}
        <section className="breakdown-section">
          <h2><FaMapMarkerAlt /> Desglose de Hotspots</h2>
          <div className="breakdown-grid">
            <div className="breakdown-item">
              <div className="breakdown-bar" style={{ width: `${(projectStats.navigationHotspots / projectStats.totalHotspots) * 100}%` }}>
                <span>{projectStats.navigationHotspots}</span>
              </div>
              <span className="breakdown-label">Navegación</span>
            </div>
            <div className="breakdown-item">
              <div className="breakdown-bar" style={{ width: `${(projectStats.elementHotspots / projectStats.totalHotspots) * 100}%` }}>
                <span>{projectStats.elementHotspots}</span>
              </div>
              <span className="breakdown-label">Información</span>
            </div>
            <div className="breakdown-item">
              <div className="breakdown-bar" style={{ width: `${(projectStats.infoHotspots / projectStats.totalHotspots) * 100}%` }}>
                <span>{projectStats.infoHotspots}</span>
              </div>
              <span className="breakdown-label">Info Detallada</span>
            </div>
          </div>
        </section>

        {/* Escenas por Área */}
        <section className="scenes-section">
          <h2><FaImage /> Escenas por Área</h2>
          {Object.entries(scenesByArea).map(([area, scenes]) => (
            scenes.length > 0 && (
              <div key={area} className="area-group">
                <h3>{area} ({scenes.length})</h3>
                <div className="scenes-grid">
                  {scenes.map((scene) => (
                    <div key={scene.key} className="scene-card">
                      <div className="scene-image-container">
                        <img src={scene.image} alt={scene.title} />
                        <div className="scene-overlay">
                          <span className="hotspot-count">
                            <FaMapMarkerAlt />
                            {Object.keys(scene.hotSpots || {}).length}
                          </span>
                        </div>
                      </div>
                      <div className="scene-info">
                        <h4>{scene.title}</h4>
                        <p className="scene-key">{scene.key}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )
          ))}
        </section>

        {/* Contenidos Disponibles */}
        <section className="content-section">
          <h2><FaFileAlt /> Contenidos Informativos</h2>
          <div className="content-grid">
            {Object.entries(hotspotContent).map(([key, content]) => (
              <div key={key} className="content-card">
                {content.image && (
                  <div className="content-image">
                    <img src={content.image} alt={content.title || key} />
                  </div>
                )}
                <div className="content-info">
                  <h4>{content.title || key}</h4>
                  {content.description && (
                    <p className="content-description">{content.description.substring(0, 100)}...</p>
                  )}
                  {content.specifications && (
                    <span className="content-specs-count">
                      {content.specifications.length} especificaciones
                    </span>
                  )}
                  {content.pdfUrl && (
                    <span className="content-pdf-badge">
                      <FaFileAlt /> PDF disponible
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default ProjectDetails;
