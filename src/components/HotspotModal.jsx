import "../styles/HotspotModal.css";

const HotspotModal = ({ isOpen, onClose, content }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button
          className="modal-close"
          onClick={onClose}
          aria-label="Cerrar modal"
        >
          &times;
        </button>

        {content.image && (
          <img src={content.image} alt="info" className="modal-image" />
        )}

        {content.text && <p className="modal-text">{content.text}</p>}
      </div>
    </div>
  );
};

export default HotspotModal;
