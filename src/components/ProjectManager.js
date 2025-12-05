import React, { useState, useEffect } from 'react';
import { FaPlus, FaShip, FaEye, FaEdit, FaTrash, FaCopy, FaDownload, FaUpload, FaMoon, FaSun, FaFolderOpen, FaCalendar, FaMapMarkerAlt } from 'react-icons/fa';
import './ProjectManager.css';
import projectService from '../services/ProjectService';
import cotecmarLogo from "../images/cotecmar-logo.png";
import ProjectEditor from './ProjectEditor';

const ProjectManager = ({ onSelectProject, onCreateNew, onViewDetails, darkMode, onToggleDarkMode }) => {
  const [projects, setProjects] = useState([]);
  const [activeProjectId, setActiveProjectId] = useState(null);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(null);
  const [stats, setStats] = useState({});
  const [editingProject, setEditingProject] = useState(null);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = () => {
    const allProjects = projectService.getAllProjects();
    setProjects(allProjects);
    
    const active = projectService.getActiveProject();
    setActiveProjectId(active?.id);
    
    const globalStats = projectService.getGlobalStats();
    setStats(globalStats);
  };

  const handleEditProject = (projectId) => {
    setEditingProject(projectId);
  };

  const handleCloseEditor = () => {
    setEditingProject(null);
  };

  const handleSaveProject = () => {
    loadProjects();
    setEditingProject(null);
  };

  const handleSelectProject = (project) => {
    projectService.setActiveProject(project.id);
    onSelectProject(project);
  };

  const handleDeleteProject = (projectId) => {
    const result = projectService.deleteProject(projectId);
    if (result.success) {
      loadProjects();
      setShowDeleteConfirm(null);
    }
  };

  const handleDuplicateProject = (projectId) => {
    const result = projectService.duplicateProject(projectId);
    if (result.success) {
      loadProjects();
    }
  };

  const handleExportProject = (projectId) => {
    projectService.exportProject(projectId);
  };

  const handleImportProject = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonData = e.target.result;
        const result = projectService.importProject(jsonData);
        if (result.success) {
          loadProjects();
        } else {
          alert('Error al importar el proyecto: ' + result.error);
        }
      } catch (error) {
        alert('Error al leer el archivo');
      }
    };
    reader.readAsText(file);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('es-CO', { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const getStatusBadge = (status) => {
    const badges = {
      active: { label: 'Activo', color: 'success' },
      draft: { label: 'Borrador', color: 'warning' },
      archived: { label: 'Archivado', color: 'secondary' }
    };
    return badges[status] || badges.draft;
  };

  if (editingProject) {
    return (
      <ProjectEditor
        projectId={editingProject}
        onClose={handleCloseEditor}
        onSave={handleSaveProject}
      />
    );
  }

  return (
    <div className="project-manager">
      {/* Header */}
      <div className="manager-header">
        <div className="header-left">
          <img src={cotecmarLogo} alt="COTECMAR" className="header-logo" />
          <div className="header-text">
            <h1>Gestión de Proyectos</h1>
            <p>COTECMAR - Sistema de Visualización 360°</p>
          </div>
        </div>
        <div className="header-actions">
          <button className="dark-mode-btn" onClick={onToggleDarkMode} title={darkMode ? "Modo claro" : "Modo oscuro"}>
            {darkMode ? <FaSun /> : <FaMoon />}
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="stats-container">
        <div className="stat-card">
          <div className="stat-icon projects">
            <FaFolderOpen />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.totalProjects || 0}</span>
            <span className="stat-label">Proyectos Totales</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active">
            <FaShip />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.activeProjects || 0}</span>
            <span className="stat-label">Proyectos Activos</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon scenes">
            <FaMapMarkerAlt />
          </div>
          <div className="stat-content">
            <span className="stat-number">{stats.totalScenes || 0}</span>
            <span className="stat-label">Escenas 360°</span>
          </div>
        </div>
      </div>

      {/* Actions Bar */}
      <div className="actions-bar">
        <button className="action-btn primary" onClick={onCreateNew}>
          <FaPlus /> Crear Nuevo Proyecto
        </button>
        <label className="action-btn secondary">
          <FaUpload /> Importar Proyecto
          <input 
            type="file" 
            accept=".json" 
            onChange={handleImportProject} 
            style={{ display: 'none' }} 
          />
        </label>
      </div>

      {/* Projects Grid */}
      <div className="projects-section">
        <h2>Mis Proyectos ({projects.length})</h2>
        <div className="projects-grid">
          {projects.map((project) => {
            const status = getStatusBadge(project.status);
            const isActive = project.id === activeProjectId;
            
            return (
              <div 
                key={project.id} 
                className={`project-card ${isActive ? 'active-project' : ''}`}
              >
                {isActive && <div className="active-badge">Proyecto Activo</div>}
                
                <div className="project-thumbnail">
                  {project.thumbnail ? (
                    <img src={project.thumbnail} alt={project.name} />
                  ) : (
                    <div className="thumbnail-placeholder">
                      <FaShip />
                    </div>
                  )}
                  <div className="thumbnail-overlay">
                    <span className={`status-badge ${status.color}`}>
                      {status.label}
                    </span>
                  </div>
                </div>

                <div className="project-info">
                  <h3>{project.name}</h3>
                  <p className="project-type">{project.vesselType}</p>
                  <p className="project-description">{project.description}</p>
                  
                  <div className="project-meta">
                    <span className="meta-item">
                      <FaCalendar />
                      {formatDate(project.dateModified)}
                    </span>
                    <span className="meta-item">
                      <FaMapMarkerAlt />
                      {project.statistics?.totalScenes || 0} escenas
                    </span>
                  </div>
                </div>

                <div className="project-actions">
                  <button 
                    className="btn-action edit" 
                    onClick={() => handleEditProject(project.id)}
                    title="Editar proyecto"
                  >
                    <FaEdit /> Editar
                  </button>
                  <button 
                    className="btn-action view" 
                    onClick={() => handleSelectProject(project)}
                    title="Ver proyecto"
                  >
                    <FaEye /> Ver
                  </button>
                  <button 
                    className="btn-action details" 
                    onClick={() => {
                      projectService.setActiveProject(project.id);
                      onViewDetails();
                    }}
                    title="Ver detalles"
                  >
                    <FaEdit /> Detalles
                  </button>
                  <button 
                    className="btn-action duplicate" 
                    onClick={() => handleDuplicateProject(project.id)}
                    title="Duplicar"
                  >
                    <FaCopy />
                  </button>
                  <button 
                    className="btn-action export" 
                    onClick={() => handleExportProject(project.id)}
                    title="Exportar"
                  >
                    <FaDownload />
                  </button>
                  <button 
                    className="btn-action delete" 
                    onClick={() => setShowDeleteConfirm(project.id)}
                    title="Eliminar"
                  >
                    <FaTrash />
                  </button>
                </div>

                {/* Delete Confirmation */}
                {showDeleteConfirm === project.id && (
                  <div className="delete-confirm">
                    <p>¿Eliminar este proyecto?</p>
                    <div className="confirm-actions">
                      <button 
                        className="btn-confirm" 
                        onClick={() => handleDeleteProject(project.id)}
                      >
                        Eliminar
                      </button>
                      <button 
                        className="btn-cancel" 
                        onClick={() => setShowDeleteConfirm(null)}
                      >
                        Cancelar
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {projects.length === 0 && (
          <div className="empty-state">
            <FaFolderOpen className="empty-icon" />
            <h3>No hay proyectos</h3>
            <p>Crea tu primer proyecto o importa uno existente</p>
            <button className="btn-create-first" onClick={onCreateNew}>
              <FaPlus /> Crear Primer Proyecto
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectManager;
