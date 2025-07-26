import { useState } from "react";
import { Pannellum } from "pannellum-react";

import dataScene from "../helpers/dataScene";
import MiniMap from "./MiniMap";
import HotspotModal from "./HotspotModal";

import renderHotspot from "../utils/renderHotspot";

import "../styles/index.css";
import "../styles/CustomHotspot.css";

export const Scene = () => {
  const getInitialSceneKey = () => {
    const savedKey = localStorage.getItem("lastSceneKey");
    return savedKey && dataScene[savedKey] ? savedKey : "insideOne";
  };

  const [scene, setScene] = useState(() => {
    const initialKey = getInitialSceneKey();
    return { ...dataScene[initialKey], key: initialKey };
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({});

  const handleMiniMapClick = (sceneKey) => {
    if (dataScene[sceneKey]) {
      const newScene = { ...dataScene[sceneKey], key: sceneKey };
      setScene(newScene);
      localStorage.setItem("lastSceneKey", sceneKey);
    }
  };

  const handleFullScreen = () => {
    const elem = document.documentElement;
    if (elem.requestFullscreen) elem.requestFullscreen();
    else if (elem.mozRequestFullScreen) elem.mozRequestFullScreen();
    else if (elem.webkitRequestFullscreen) elem.webkitRequestFullscreen();
    else if (elem.msRequestFullscreen) elem.msRequestFullscreen();
  };

  return (
    <>
      <Pannellum
        width="100%"
        height="100vh"
        title={scene.title}
        image={scene.image}
        pitch={scene.pitch}
        yaw={scene.yaw}
        hfov={130}
        autoLoad
        showFullscreenCtrl={false}
        showZoomCtrl={false}
        hotspotDebug
      >
        {Object.entries(scene.hotSpots).map(([key, element], i) =>
          renderHotspot({
            hotspot: { ...element, key },
            index: i,
            setScene,
            setModalContent,
            setModalOpen,
          })
        )}
      </Pannellum>

      <MiniMap
        onHotspotClick={handleMiniMapClick}
        currentSceneKey={scene.key}
      />

      <HotspotModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        content={modalContent}
      />

      <button className="fullscreen-button" onClick={handleFullScreen}>
        ⛶
      </button>
    </>
  );
};
