import React, { useState, useEffect } from 'react';
import { 
  FaSave, 
  FaTimes, 
  FaPlus, 
  FaTrash, 
  FaImage, 
  FaMapMarkerAlt, 
  FaEdit,
  FaCog,
  FaEye,
  FaArrowLeft,
  FaInfoCircle,
  FaUpload
} from 'react-icons/fa';
import './ProjectEditor.css';
import projectService from '../services/ProjectService';

const ProjectEditor = ({ projectId, onClose, onSave }) => {
  const [project, setProject] = useState(null);
  const [activeTab, setActiveTab] = useState('basic'); // 'basic', 'experiences', 'scenes', 'hotspots'
  const [selectedScene, setSelectedScene] = useState(null);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    if (projectId) {
      const proj = projectService.getProjectById(projectId);
      setProject(proj);
    }
  }, [projectId]);

  if (!project) return <div className="loading">Cargando proyecto...</div>;

  // === HANDLERS ===
  const handleBasicInfoChange = (field, value) => {
    setProject(prev => ({
      ...prev,
      [field]: value
    }));
    setHasChanges(true);
  };

  const handleAddExperience = () => {
    const newExp = {
      id: `exp_${Date.now()}`,
      name: 'Nueva Experiencia',
      icon: 'FaShip',
      startScene: '',
      description: ''
    };
    setProject(prev => ({
      ...prev,
      experiences: [...prev.experiences, newExp]
    }));
    setHasChanges(true);
  };

  const handleUpdateExperience = (index, field, value) => {
    setProject(prev => {
      const newExperiences = [...prev.experiences];
      newExperiences[index] = {
        ...newExperiences[index],
        [field]: value
      };
      return { ...prev, experiences: newExperiences };
    });
    setHasChanges(true);
  };

  const handleDeleteExperience = (index) => {
    if (window.confirm('¿Eliminar esta experiencia?')) {
      setProject(prev => ({
        ...prev,
        experiences: prev.experiences.filter((_, i) => i !== index)
      }));
      setHasChanges(true);
    }
  };

  const handleAddScene = () => {
    const sceneKey = `scene_${Date.now()}`;
    const newScene = {
      title: 'Nueva Escena',
      image: '',
      pitch: 0,
      yaw: 0,
      hotSpots: {}
    };
    
    setProject(prev => ({
      ...prev,
      scenes: {
        ...prev.scenes,
        [sceneKey]: newScene
      }
    }));
    setHasChanges(true);
  };

  const handleUpdateScene = (sceneKey, field, value) => {
    setProject(prev => ({
      ...prev,
      scenes: {
        ...prev.scenes,
        [sceneKey]: {
          ...prev.scenes[sceneKey],
          [field]: value
        }
      }
    }));
    setHasChanges(true);
  };

  const handleDeleteScene = (sceneKey) => {
    if (window.confirm('¿Eliminar esta escena? Esta acción no se puede deshacer.')) {
      setProject(prev => {
        const newScenes = { ...prev.scenes };
        delete newScenes[sceneKey];
        return { ...prev, scenes: newScenes };
      });
      setHasChanges(true);
    }
  };

  const handleImageUpload = (sceneKey, event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      handleUpdateScene(sceneKey, 'image', e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleAddHotspot = (sceneKey) => {
    const hotspotKey = `hotspot_${Date.now()}`;
    const newHotspot = {
      type: 'custom',
      pitch: 0,
      yaw: 0,
      cssClass: 'moveScene',
      scene: '',
      label: 'Nuevo Hotspot'
    };

    setProject(prev => ({
      ...prev,
      scenes: {
        ...prev.scenes,
        [sceneKey]: {
          ...prev.scenes[sceneKey],
          hotSpots: {
            ...prev.scenes[sceneKey].hotSpots,
            [hotspotKey]: newHotspot
          }
        }
      }
    }));
    setHasChanges(true);
  };

  const handleUpdateHotspot = (sceneKey, hotspotKey, field, value) => {
    setProject(prev => ({
      ...prev,
      scenes: {
        ...prev.scenes,
        [sceneKey]: {
          ...prev.scenes[sceneKey],
          hotSpots: {
            ...prev.scenes[sceneKey].hotSpots,
            [hotspotKey]: {
              ...prev.scenes[sceneKey].hotSpots[hotspotKey],
              [field]: value
            }
          }
        }
      }
    }));
    setHasChanges(true);
  };

  const handleDeleteHotspot = (sceneKey, hotspotKey) => {
    if (window.confirm('¿Eliminar este hotspot?')) {
      setProject(prev => {
        const newHotspots = { ...prev.scenes[sceneKey].hotSpots };
        delete newHotspots[hotspotKey];
        return {
          ...prev,
          scenes: {
            ...prev.scenes,
            [sceneKey]: {
              ...prev.scenes[sceneKey],
              hotSpots: newHotspots
            }
          }
        };
      });
      setHasChanges(true);
    }
  };

  const handleSave = () => {
    const result = projectService.saveProject(project);
    if (result.success) {
      setHasChanges(false);
      alert('Proyecto guardado exitosamente');
      if (onSave) onSave(project);
    } else {
      alert('Error al guardar: ' + result.error);
    }
  };

  const handleClose = () => {
    if (hasChanges) {
      if (window.confirm('Hay cambios sin guardar. ¿Deseas salir sin guardar?')) {
        onClose();
      }
    } else {
      onClose();
    }
  };

  const iconOptions = ['FaShip', 'FaCog', 'FaAnchor', 'FaWater', 'FaMapMarkerAlt', 'FaBuilding'];
  const hotspotTypes = ['moveScene', 'hotSpotElement', 'infoHotspot'];

  return (
    <div className="project-editor">
      {/* Header */}
      <div className="editor-header">
        <div className="header-left">
          <FaEdit className="header-icon" />
          <div>
            <h1>Editando: {project.name}</h1>
            <p>{hasChanges ? '● Cambios sin guardar' : 'Todo guardado'}</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="btn-save" onClick={handleSave} disabled={!hasChanges}>
            <FaSave /> Guardar Cambios
          </button>
          <button className="btn-close" onClick={handleClose}>
            <FaTimes /> Cerrar
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="editor-tabs">
        <button 
          className={`tab ${activeTab === 'basic' ? 'active' : ''}`}
          onClick={() => setActiveTab('basic')}
        >
          <FaInfoCircle /> Información Básica
        </button>
        <button 
          className={`tab ${activeTab === 'experiences' ? 'active' : ''}`}
          onClick={() => setActiveTab('experiences')}
        >
          <FaEye /> Experiencias ({project.experiences?.length || 0})
        </button>
        <button 
          className={`tab ${activeTab === 'scenes' ? 'active' : ''}`}
          onClick={() => setActiveTab('scenes')}
        >
          <FaImage /> Escenas 360° ({Object.keys(project.scenes || {}).length})
        </button>
        <button 
          className={`tab ${activeTab === 'hotspots' ? 'active' : ''}`}
          onClick={() => setActiveTab('hotspots')}
        >
          <FaMapMarkerAlt /> Hotspots
        </button>
      </div>

      {/* Content */}
      <div className="editor-content">
        {/* BASIC INFO TAB */}
        {activeTab === 'basic' && (
          <div className="tab-content">
            <div className="section">
              <h2>Información del Proyecto</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Nombre del Proyecto *</label>
                  <input
                    type="text"
                    value={project.name}
                    onChange={(e) => handleBasicInfoChange('name', e.target.value)}
                    placeholder="Ej: ARC Independiente"
                  />
                </div>

                <div className="form-group">
                  <label>Tipo de Embarcación *</label>
                  <input
                    type="text"
                    value={project.vesselType}
                    onChange={(e) => handleBasicInfoChange('vesselType', e.target.value)}
                    placeholder="Ej: Patrullero de Costa"
                  />
                </div>

                <div className="form-group full-width">
                  <label>Descripción</label>
                  <textarea
                    value={project.description}
                    onChange={(e) => handleBasicInfoChange('description', e.target.value)}
                    placeholder="Descripción detallada del proyecto..."
                    rows="4"
                  />
                </div>

                <div className="form-group">
                  <label>Estado</label>
                  <select
                    value={project.status}
                    onChange={(e) => handleBasicInfoChange('status', e.target.value)}
                  >
                    <option value="active">Activo</option>
                    <option value="draft">Borrador</option>
                    <option value="archived">Archivado</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Imagen de Portada (URL)</label>
                  <input
                    type="text"
                    value={project.thumbnail}
                    onChange={(e) => handleBasicInfoChange('thumbnail', e.target.value)}
                    placeholder="/images/portada.jpg"
                  />
                </div>
              </div>
            </div>

            <div className="section">
              <h2>Configuración Avanzada</h2>
              <div className="form-grid">
                <div className="form-group">
                  <label>Color Primario</label>
                  <input
                    type="color"
                    value={project.settings?.primaryColor || '#003d82'}
                    onChange={(e) => setProject(prev => ({
                      ...prev,
                      settings: { ...prev.settings, primaryColor: e.target.value }
                    }))}
                  />
                </div>

                <div className="form-group">
                  <label>Color Secundario</label>
                  <input
                    type="color"
                    value={project.settings?.secondaryColor || '#0057b8'}
                    onChange={(e) => setProject(prev => ({
                      ...prev,
                      settings: { ...prev.settings, secondaryColor: e.target.value }
                    }))}
                  />
                </div>

                <div className="form-group">
                  <label>Campo de Visión (HFOV)</label>
                  <input
                    type="number"
                    value={project.settings?.defaultHfov || 140}
                    onChange={(e) => setProject(prev => ({
                      ...prev,
                      settings: { ...prev.settings, defaultHfov: parseInt(e.target.value) }
                    }))}
                    min="60"
                    max="180"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* EXPERIENCES TAB */}
        {activeTab === 'experiences' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Experiencias del Proyecto</h2>
              <button className="btn-add" onClick={handleAddExperience}>
                <FaPlus /> Añadir Experiencia
              </button>
            </div>

            <div className="experiences-list">
              {project.experiences?.map((exp, index) => (
                <div key={exp.id} className="experience-item">
                  <div className="item-header">
                    <h3>Experiencia #{index + 1}</h3>
                    <button 
                      className="btn-delete-small"
                      onClick={() => handleDeleteExperience(index)}
                    >
                      <FaTrash />
                    </button>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label>ID de Experiencia</label>
                      <input
                        type="text"
                        value={exp.id}
                        onChange={(e) => handleUpdateExperience(index, 'id', e.target.value)}
                        placeholder="bridge"
                      />
                    </div>

                    <div className="form-group">
                      <label>Nombre</label>
                      <input
                        type="text"
                        value={exp.name}
                        onChange={(e) => handleUpdateExperience(index, 'name', e.target.value)}
                        placeholder="Puente de Gobierno"
                      />
                    </div>

                    <div className="form-group">
                      <label>Icono</label>
                      <select
                        value={exp.icon}
                        onChange={(e) => handleUpdateExperience(index, 'icon', e.target.value)}
                      >
                        {iconOptions.map(icon => (
                          <option key={icon} value={icon}>{icon}</option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group">
                      <label>Escena Inicial</label>
                      <select
                        value={exp.startScene}
                        onChange={(e) => handleUpdateExperience(index, 'startScene', e.target.value)}
                      >
                        <option value="">Seleccionar escena...</option>
                        {Object.keys(project.scenes || {}).map(sceneKey => (
                          <option key={sceneKey} value={sceneKey}>
                            {project.scenes[sceneKey].title || sceneKey}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="form-group full-width">
                      <label>Descripción</label>
                      <textarea
                        value={exp.description}
                        onChange={(e) => handleUpdateExperience(index, 'description', e.target.value)}
                        placeholder="Descripción de la experiencia..."
                        rows="2"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCENES TAB */}
        {activeTab === 'scenes' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Escenas 360°</h2>
              <button className="btn-add" onClick={handleAddScene}>
                <FaPlus /> Añadir Escena
              </button>
            </div>

            <div className="scenes-grid">
              {Object.entries(project.scenes || {}).map(([sceneKey, scene]) => (
                <div key={sceneKey} className="scene-card-editor">
                  <div className="scene-preview">
                    {scene.image ? (
                      <img src={scene.image} alt={scene.title} />
                    ) : (
                      <div className="no-image">
                        <FaImage />
                        <span>Sin imagen</span>
                      </div>
                    )}
                    <label className="upload-overlay">
                      <FaUpload />
                      <span>Cambiar imagen</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleImageUpload(sceneKey, e)}
                        style={{ display: 'none' }}
                      />
                    </label>
                  </div>

                  <div className="scene-form">
                    <div className="form-group">
                      <label>Clave de Escena</label>
                      <input
                        type="text"
                        value={sceneKey}
                        disabled
                        style={{ opacity: 0.6 }}
                      />
                    </div>

                    <div className="form-group">
                      <label>Título</label>
                      <input
                        type="text"
                        value={scene.title}
                        onChange={(e) => handleUpdateScene(sceneKey, 'title', e.target.value)}
                        placeholder="Nombre de la escena"
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Pitch (vertical)</label>
                        <input
                          type="number"
                          value={scene.pitch}
                          onChange={(e) => handleUpdateScene(sceneKey, 'pitch', parseFloat(e.target.value))}
                          step="0.1"
                        />
                      </div>

                      <div className="form-group">
                        <label>Yaw (horizontal)</label>
                        <input
                          type="number"
                          value={scene.yaw}
                          onChange={(e) => handleUpdateScene(sceneKey, 'yaw', parseFloat(e.target.value))}
                          step="0.1"
                        />
                      </div>
                    </div>

                    <div className="scene-actions">
                      <button
                        className="btn-secondary-small"
                        onClick={() => setSelectedScene(sceneKey)}
                      >
                        <FaMapMarkerAlt /> Hotspots ({Object.keys(scene.hotSpots || {}).length})
                      </button>
                      <button
                        className="btn-danger-small"
                        onClick={() => handleDeleteScene(sceneKey)}
                      >
                        <FaTrash /> Eliminar
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HOTSPOTS TAB */}
        {activeTab === 'hotspots' && (
          <div className="tab-content">
            <div className="section-header">
              <h2>Gestión de Hotspots</h2>
              <p>Selecciona una escena para editar sus hotspots</p>
            </div>

            <div className="scene-selector">
              <label>Escena:</label>
              <select
                value={selectedScene || ''}
                onChange={(e) => setSelectedScene(e.target.value)}
              >
                <option value="">Seleccionar escena...</option>
                {Object.entries(project.scenes || {}).map(([key, scene]) => (
                  <option key={key} value={key}>
                    {scene.title || key} ({Object.keys(scene.hotSpots || {}).length} hotspots)
                  </option>
                ))}
              </select>
            </div>

            {selectedScene && project.scenes[selectedScene] && (
              <>
                <div className="section-header">
                  <h3>Hotspots de: {project.scenes[selectedScene].title}</h3>
                  <button className="btn-add" onClick={() => handleAddHotspot(selectedScene)}>
                    <FaPlus /> Añadir Hotspot
                  </button>
                </div>

                <div className="hotspots-list">
                  {Object.entries(project.scenes[selectedScene].hotSpots || {}).map(([hotspotKey, hotspot]) => (
                    <div key={hotspotKey} className="hotspot-item">
                      <div className="item-header">
                        <h4>{hotspot.label || hotspotKey}</h4>
                        <button
                          className="btn-delete-small"
                          onClick={() => handleDeleteHotspot(selectedScene, hotspotKey)}
                        >
                          <FaTrash />
                        </button>
                      </div>

                      <div className="form-grid">
                        <div className="form-group">
                          <label>Clave del Hotspot</label>
                          <input
                            type="text"
                            value={hotspotKey}
                            disabled
                            style={{ opacity: 0.6 }}
                          />
                        </div>

                        <div className="form-group">
                          <label>Tipo</label>
                          <select
                            value={hotspot.cssClass}
                            onChange={(e) => handleUpdateHotspot(selectedScene, hotspotKey, 'cssClass', e.target.value)}
                          >
                            {hotspotTypes.map(type => (
                              <option key={type} value={type}>{type}</option>
                            ))}
                          </select>
                        </div>

                        <div className="form-group">
                          <label>Pitch</label>
                          <input
                            type="number"
                            value={hotspot.pitch}
                            onChange={(e) => handleUpdateHotspot(selectedScene, hotspotKey, 'pitch', parseFloat(e.target.value))}
                            step="0.1"
                          />
                        </div>

                        <div className="form-group">
                          <label>Yaw</label>
                          <input
                            type="number"
                            value={hotspot.yaw}
                            onChange={(e) => handleUpdateHotspot(selectedScene, hotspotKey, 'yaw', parseFloat(e.target.value))}
                            step="0.1"
                          />
                        </div>

                        {hotspot.cssClass === 'moveScene' && (
                          <>
                            <div className="form-group">
                              <label>Escena Destino</label>
                              <select
                                value={hotspot.scene || ''}
                                onChange={(e) => handleUpdateHotspot(selectedScene, hotspotKey, 'scene', e.target.value)}
                              >
                                <option value="">Seleccionar...</option>
                                {Object.keys(project.scenes || {}).map(key => (
                                  <option key={key} value={key}>
                                    {project.scenes[key].title || key}
                                  </option>
                                ))}
                              </select>
                            </div>

                            <div className="form-group full-width">
                              <label>Etiqueta</label>
                              <input
                                type="text"
                                value={hotspot.label || ''}
                                onChange={(e) => handleUpdateHotspot(selectedScene, hotspotKey, 'label', e.target.value)}
                                placeholder="Ir a..."
                              />
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  ))}

                  {Object.keys(project.scenes[selectedScene].hotSpots || {}).length === 0 && (
                    <div className="empty-hotspots">
                      <FaMapMarkerAlt />
                      <p>No hay hotspots en esta escena</p>
                      <button className="btn-add" onClick={() => handleAddHotspot(selectedScene)}>
                        <FaPlus /> Añadir Primer Hotspot
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectEditor;
