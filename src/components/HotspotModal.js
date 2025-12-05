import React, { useEffect, useState } from "react";
import { FaTimes, FaFileDownload } from "react-icons/fa";
import "./HotspotModal.css";

const HotspotModal = ({ isOpen, onClose, content }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setVisible(true);
    } else {
      setVisible(false);
    }
  }, [isOpen, content]);

  const handleDownloadPDF = () => {
    const link = document.createElement("a");
    link.href = content.pdfUrl;
    link.download = content.pdfName || "documento.pdf";
    link.target = "_blank";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (!isOpen) return null;

  return (
    <div
      className={`modal-overlay ${visible ? "visible" : ""}`}
      onClick={onClose}
    >
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          <FaTimes />
        </button>

        {content.title && <h2>{content.title}</h2>}

        {content.image && (
          <div className="modal-image-container">
            <img
              src={content.image}
              alt={content.title}
              className="modal-image"
            />
          </div>
        )}

        {content.description && (
          <div className="modal-description">
            <p>{content.description}</p>
          </div>
        )}

        {content.specifications && (
          <div className="modal-specifications">
            <h4>Especificaciones Técnicas</h4>
            <ul>
              {content.specifications.map((spec, index) => (
                <li key={index}>{spec}</li>
              ))}
            </ul>
          </div>
        )}

        {content.pdfUrl && (
          <div className="modal-download">
            <button className="download-btn" onClick={handleDownloadPDF}>
              <FaFileDownload /> Descargar PDF
            </button>
          </div>
        )}

        {content.text && <p>{content.text}</p>}
      </div>
    </div>
  );
};

export default HotspotModal;
