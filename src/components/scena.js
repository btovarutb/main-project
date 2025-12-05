import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import { Pannellum } from "pannellum-react";
import { FaArrowLeft, FaMoon, FaSun } from "react-icons/fa";
import dataScene from "../helpers/dataScene";
import TopMapOverlay from "./TopMapOverlay";
import ControlBar from "./ControlBar";
import hotspotContent from "../helpers/hotspotContent";
import infoContentData from "../helpers/infoContent";
import HotspotModal from "./HotspotModal";
import CustomHotspot from "./CustomHotspot";
import InfoSidebar from "./InfoSidebar";
import InteractiveMap from "./InteractiveMap";
import Breadcrumbs from "./Breadcrumbs";
import NavigationHistory from "./NavigationHistory";
import cameraIcon from "../images/cameraicon.png";
import niigataIcon from "../images/niigataicon.png";
import shaftingIcon from "../images/shaftingicon.png";
import "../styles/index.css";
import "./CustomHotspot.css";

export default function Scene({ selectedExperience, onBackToSelector, darkMode, onToggleDarkMode }) {
  // Mapear experiencias a escenas específicas
  const getInitialScene = (experience) => {
    switch (experience) {
      case "bridge":
        return { ...dataScene["insideOne"], key: "insideOne" };
      case "engine-room":
        // Use insideFourteen which has the machine room hotspots
        return { ...dataScene["insideFourteen"], key: "insideFourteen" };
      case "deck":
        return { ...dataScene["insideSix"], key: "insideSix" };
      case "bow":
        return { ...dataScene["insideFour"], key: "insideFour" };
      default:
        return { ...dataScene["insideOne"], key: "insideOne" };
    }
  };

  const [scene, setScene] = useState(() => getInitialScene(selectedExperience));
  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});
  const [infoSidebarOpen, setInfoSidebarOpen] = useState(false);
  const [currentInfoContent, setCurrentInfoContent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);
  const [userInteracting, setUserInteracting] = useState(false);
  const [currentHfov, setCurrentHfov] = useState(140);
  const [pannellumRef, setPannellumRef] = useState(null);

  // Actualizar escena cuando cambie la experiencia seleccionada
  React.useEffect(() => {
    if (selectedExperience) {
      const newScene = getInitialScene(selectedExperience);
      setScene(newScene);
    }
  }, [selectedExperience]);

  // Mapeo de iconos para los hotspots del cuarto de máquinas
  const hotspotIcons = {
    niigataMotorPhoto: cameraIcon,
    niigataSelectionGuide: niigataIcon,
    shaftingArrangement: shaftingIcon,
  };

  const hotSpots = (element, i) => {
    if (element.cssClass === "moveScene") {
      return (
        <Pannellum.Hotspot
          key={i}
          type={element.type}
          yaw={element.yaw}
          pitch={element.pitch}
          cssClass={element.cssClass}
          tooltip={(hotSpotDiv) => {
            const root = ReactDOM.createRoot(hotSpotDiv);
            root.render(
              <CustomHotspot
                previewImage={element.previewImage}
                label={element.label}
              />
            );
          }}
          tooltipArg={element}
          handleClick={() => {
            setScene({ ...dataScene[element.scene], key: element.scene });
          }}
        />
      );
    } else if (element.cssClass === "hotSpotElement") {
      return (
        <Pannellum.Hotspot
          key={i}
          type={element.type}
          yaw={element.yaw}
          pitch={element.pitch}
          cssClass={element.cssClass}
          handleClick={() => {
            const content = hotspotContent[element.key];
            if (content) {
              setModalContent(content);
              setModalOpen(true);
            }
          }}
        />
      );
    } else if (element.cssClass === "infoHotspot") {
      // Check if this is one of the machine room hotspots that should use modal
      const machineRoomHotspots = [
        "niigataMotorPhoto",
        "niigataSelectionGuide",
        "shaftingArrangement",
      ];
      const useModal = machineRoomHotspots.includes(element.key);

      if (useModal) {
        // Use navigation-type hotspot but open modal instead of changing scene
        return (
          <Pannellum.Hotspot
            key={i}
            type="custom"
            yaw={element.yaw}
            pitch={element.pitch}
            cssClass="moveScene"
            tooltip={(hotSpotDiv) => {
              const root = ReactDOM.createRoot(hotSpotDiv);
              root.render(
                <div className="custom-icon-hotspot">
                  <img
                    src={hotspotIcons[element.key]}
                    alt={element.label}
                    className="hotspot-custom-icon"
                  />
                  <span className="hotspot-custom-label">{element.label}</span>
                </div>
              );
            }}
            tooltipArg={element}
            handleClick={() => {
              const content = hotspotContent[element.key];
              if (content) {
                setModalContent(content);
                setModalOpen(true);
              }
            }}
          />
        );
      } else {
        // Use original approach for other info hotspots
        return (
          <Pannellum.Hotspot
            key={i}
            type="info"
            yaw={element.yaw}
            pitch={element.pitch}
            cssClass={element.cssClass}
            tooltip={(hotSpotDiv) => {
              const root = ReactDOM.createRoot(hotSpotDiv);
              root.render(
                <CustomHotspot
                  previewImage={element.previewImage}
                  label={element.label}
                  type="info"
                />
              );
            }}
            tooltipArg={element}
            handleClick={() => {
              const content = infoContentData[element.key];
              if (content) {
                setCurrentInfoContent(content);
                setInfoSidebarOpen(true);
              }
            }}
          />
        );
      }
    }
  };

  const handleMiniMapClick = (sceneKey) => {
    if (dataScene[sceneKey]) {
      setScene({ ...dataScene[sceneKey], key: sceneKey });
    }
  };

  const handleFullScreen = () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) {
      elem.requestFullscreen();
    } else if (elem.mozRequestFullScreen) {
      elem.mozRequestFullScreen();
    } else if (elem.webkitRequestFullscreen) {
      elem.webkitRequestFullscreen();
    } else if (elem.msRequestFullscreen) {
      elem.msRequestFullscreen();
    }
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
    setAutoRotate(!autoRotate);
  };

  const handleZoomIn = () => {
    if (pannellumRef) {
      const newHfov = Math.max(currentHfov - 10, 80);
      pannellumRef.getViewer().setHfov(newHfov);
      setCurrentHfov(newHfov);
    }
  };

  const handleZoomOut = () => {
    if (pannellumRef) {
      const newHfov = Math.min(currentHfov + 10, 150);
      pannellumRef.getViewer().setHfov(newHfov);
      setCurrentHfov(newHfov);
    }
  };

  const handleVR = () => {
    // Implementar modo VR
  };

  const handlePrevious = () => {
    const sceneKeys = Object.keys(dataScene);
    const currentIndex = sceneKeys.indexOf(scene.key);
    const previousIndex =
      currentIndex > 0 ? currentIndex - 1 : sceneKeys.length - 1;
    const previousSceneKey = sceneKeys[previousIndex];
    setScene({ ...dataScene[previousSceneKey], key: previousSceneKey });
  };

  const handleNext = () => {
    const sceneKeys = Object.keys(dataScene);
    const currentIndex = sceneKeys.indexOf(scene.key);
    const nextIndex =
      currentIndex < sceneKeys.length - 1 ? currentIndex + 1 : 0;
    const nextSceneKey = sceneKeys[nextIndex];
    setScene({ ...dataScene[nextSceneKey], key: nextSceneKey });
  };

  const handleMoveUp = () => {
    if (pannellumRef) {
      const currentPitch = pannellumRef.getViewer().getPitch();
      const newPitch = Math.min(currentPitch + 15, 180);
      pannellumRef.getViewer().setPitch(newPitch);
    }
  };

  const handleMoveDown = () => {
    if (pannellumRef) {
      const currentPitch = pannellumRef.getViewer().getPitch();
      const newPitch = Math.max(currentPitch - 15, -180);
      pannellumRef.getViewer().setPitch(newPitch);
    }
  };

  const handleUserInteraction = () => {
    setUserInteracting(true);
    setAutoRotate(false);

    // Resetear después de 3 segundos de inactividad
    setTimeout(() => {
      setUserInteracting(false);
      if (isPlaying) {
        setAutoRotate(true);
      }
    }, 3000);
  };

  // Obtener el número total de escenas
  const totalScenes = Object.keys(dataScene).length;
  const currentSceneNumber = Object.keys(dataScene).indexOf(scene.key) + 1;

  return (
    <>
      <Pannellum
        width={"100%"}
        height={"100vh"}
        title={scene.title}
        image={scene.image}
        pitch={scene.pitch}
        yaw={scene.yaw}
        hfov={currentHfov}
        ref={setPannellumRef}
        minHfov={80}
        maxHfov={150}
        autoLoad
        showFullscreenCtrl={false}
        showZoomCtrl={false}
        hotspotDebug={false}
        minPitch={-140}
        maxPitch={140}
        crossOrigin="anonymous"
        imageLoader={true}
        dynamicUpdate={true}
        compass={false}
        keyboardZoom={false}
        mouseZoom={true}
        doubleClickZoom={false}
        dragMode={1}
        autoRotate={autoRotate && !userInteracting ? 2 : 0}
        autoRotateInactivityDelay={3000}
        autoRotateStopDelay={3000}
        onMouseDown={handleUserInteraction}
        onTouchStart={handleUserInteraction}
        onLoad={() => {}}
      >
        {Object.entries(scene.hotSpots).map(([key, element], i) =>
          hotSpots({ ...element, key }, i)
        )}
      </Pannellum>

      <ControlBar
        currentScene={currentSceneNumber}
        totalScenes={totalScenes}
        onPrevious={handlePrevious}
        onNext={handleNext}
        onPlayPause={handlePlayPause}
        onMoveUp={handleMoveUp}
        onMoveDown={handleMoveDown}
        onZoomIn={handleZoomIn}
        onZoomOut={handleZoomOut}
        onVR={handleVR}
        onFullscreen={handleFullScreen}
        isPlaying={isPlaying}
      />

      <HotspotModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        content={modalContent}
      />

      <InfoSidebar
        isOpen={infoSidebarOpen}
        onClose={() => setInfoSidebarOpen(false)}
        content={currentInfoContent}
      />

      {/* Panel de control superior derecho */}
      <div className="top-right-controls">
        <button className="dark-mode-toggle-compact" onClick={onToggleDarkMode} title={darkMode ? "Modo claro" : "Modo oscuro"}>
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
        <InteractiveMap
          currentScene={scene.key}
          onSceneSelect={(sceneKey) => {
            if (dataScene[sceneKey]) {
              setScene({ ...dataScene[sceneKey], key: sceneKey });
            }
          }}
          scenes={dataScene}
        />
      </div>

      <TopMapOverlay
        onHotspotClick={handleMiniMapClick}
        currentSceneKey={scene.key}
      />

      <Breadcrumbs
        currentScene={scene.key}
        onBackToSelector={onBackToSelector}
        onNavigate={(target) => {
          if (target === "home") {
            onBackToSelector();
          } else if (dataScene[target]) {
            setScene({ ...dataScene[target], key: target });
          }
        }}
      />

      <NavigationHistory
        currentScene={scene.key}
        onNavigate={(sceneKey) => {
          if (dataScene[sceneKey]) {
            setScene({ ...dataScene[sceneKey], key: sceneKey });
          }
        }}
        onBack={(sceneKey) => {
          if (dataScene[sceneKey]) {
            setScene({ ...dataScene[sceneKey], key: sceneKey });
          }
        }}
      />
    </>
  );
}
