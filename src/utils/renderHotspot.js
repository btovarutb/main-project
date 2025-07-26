import { Pannellum } from "pannellum-react";
import ReactDOM from "react-dom/client";
import CustomHotspot from "../components/CustomHotspot";
import dataScene from "../helpers/dataScene";
import hotspotContent from "../helpers/hotspotContent";

const renderHotspot = ({
  hotspot,
  index,
  setScene,
  setModalContent,
  setModalOpen,
}) => {
  const {
    key,
    type,
    yaw,
    pitch,
    cssClass,
    previewImage,
    label,
    scene: targetScene,
  } = hotspot;

  const commonProps = {
    key: index,
    type,
    yaw,
    pitch,
    cssClass,
  };

  if (cssClass === "moveScene") {
    return (
      <Pannellum.Hotspot
        {...commonProps}
        tooltip={(div) => {
          const root = ReactDOM.createRoot(div);
          root.render(
            <CustomHotspot previewImage={previewImage} label={label} />
          );
        }}
        tooltipArg={hotspot}
        handleClick={() => {
          const nextScene = { ...dataScene[targetScene], key: targetScene };
          setScene(nextScene);
          localStorage.setItem("lastSceneKey", targetScene);
        }}
      />
    );
  }

  if (cssClass === "hotSpotElement") {
    return (
      <Pannellum.Hotspot
        {...commonProps}
        handleClick={() => {
          const content = hotspotContent[key];
          if (content) {
            setModalContent(content);
            setModalOpen(true);
          }
        }}
      />
    );
  }

  return null;
};

export default renderHotspot;
