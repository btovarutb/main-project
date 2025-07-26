import PropTypes from "prop-types";

const MiniHotspot = ({ top, left, title, isActive, onClick }) => (
  <button
    className={`mini-hotspot ${isActive ? "active" : ""}`}
    style={{ top, left }}
    onClick={onClick}
    title={title}
  />
);

MiniHotspot.propTypes = {
  top: PropTypes.string.isRequired,
  left: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  isActive: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};

export default MiniHotspot;
