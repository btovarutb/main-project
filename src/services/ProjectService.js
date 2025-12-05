// ProjectService.js - Servicio para gestionar proyectos
import dataScene from '../helpers/dataScene';
import hotspotContent from '../helpers/hotspotContent';
import { HOTSPOTS_PLAN_V1, HOTSPOTS_PLAN_V2 } from '../data/hotspostData';

// Función para generar UUID único
const generateUUID = () => {
  return 'proj_' + Date.now() + '_' + Math.random().toString(36).substr(2, 9);
};

// Proyecto actual convertido al nuevo formato
const createCurrentProject = () => {
  return {
    id: 'arc-independiente-001',
    name: 'ARC Independiente',
    description: 'Patrullero de Costa - Recorrido virtual completo con 19 escenas 360° interactivas',
    vesselType: 'Patrullero de Costa',
    dateCreated: new Date('2024-01-15').toISOString(),
    dateModified: new Date().toISOString(),
    thumbnail: '/images/PuenteDeGobierno.jpg',
    status: 'active',
    
    experiences: [
      {
        id: 'bridge',
        name: 'Puente de Gobierno',
        icon: 'FaShip',
        startScene: 'insideOne',
        description: 'Explora el área de control principal del barco'
      },
      {
        id: 'engine-room',
        name: 'Cuarto de Máquinas',
        icon: 'FaCog',
        startScene: 'insideFourteen',
        description: 'Descubre el corazón mecánico del barco'
      },
      {
        id: 'deck',
        name: 'Cubierta Principal',
        icon: 'FaAnchor',
        startScene: 'insideSix',
        description: 'Recorre las áreas de trabajo al aire libre'
      },
      {
        id: 'bow',
        name: 'Proa',
        icon: 'FaWater',
        startScene: 'insideFour',
        description: 'Explora la parte frontal del barco'
      }
    ],
    
    scenes: dataScene,
    hotspotContents: hotspotContent,
    
    maps: {
      planV1: {
        name: 'Plano Superior',
        hotspots: HOTSPOTS_PLAN_V1
      },
      planV2: {
        name: 'Plano Inferior',
        hotspots: HOTSPOTS_PLAN_V2
      }
    },
    
    statistics: {
      totalScenes: Object.keys(dataScene).length,
      totalHotspots: 0, // Se calculará dinámicamente
      totalContents: Object.keys(hotspotContent).length,
      totalVisits: 0
    },
    
    settings: {
      primaryColor: '#003d82',
      secondaryColor: '#0057b8',
      accentColor: '#3b82f6',
      defaultHfov: 140,
      autoRotate: true
    }
  };
};

// Clase ProjectService para manejar operaciones CRUD
class ProjectService {
  constructor() {
    this.storageKey = 'cotecmar_projects';
    this.activeProjectKey = 'cotecmar_active_project';
    this.initializeProjects();
  }

  // Inicializar proyectos - agregar proyecto actual si no existe
  initializeProjects() {
    const projects = this.getAllProjects();
    if (projects.length === 0) {
      const currentProject = createCurrentProject();
      this.saveProject(currentProject);
      this.setActiveProject(currentProject.id);
    }
  }

  // Obtener todos los proyectos
  getAllProjects() {
    try {
      const stored = localStorage.getItem(this.storageKey);
      return stored ? JSON.parse(stored) : [];
    } catch (error) {
      console.error('Error loading projects:', error);
      return [];
    }
  }

  // Obtener proyecto por ID
  getProjectById(projectId) {
    const projects = this.getAllProjects();
    return projects.find(p => p.id === projectId);
  }

  // Obtener proyecto activo
  getActiveProject() {
    const activeId = localStorage.getItem(this.activeProjectKey);
    if (activeId) {
      return this.getProjectById(activeId);
    }
    // Si no hay activo, retornar el primero
    const projects = this.getAllProjects();
    return projects.length > 0 ? projects[0] : null;
  }

  // Establecer proyecto activo
  setActiveProject(projectId) {
    localStorage.setItem(this.activeProjectKey, projectId);
  }

  // Guardar nuevo proyecto o actualizar existente
  saveProject(project) {
    const projects = this.getAllProjects();
    const existingIndex = projects.findIndex(p => p.id === project.id);
    
    project.dateModified = new Date().toISOString();
    
    if (existingIndex >= 0) {
      // Actualizar existente
      projects[existingIndex] = project;
    } else {
      // Agregar nuevo
      projects.push(project);
    }
    
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(projects));
      return { success: true, project };
    } catch (error) {
      console.error('Error saving project:', error);
      return { success: false, error: error.message };
    }
  }

  // Crear nuevo proyecto
  createProject(projectData) {
    const newProject = {
      id: generateUUID(),
      name: projectData.name || 'Nuevo Proyecto',
      description: projectData.description || '',
      vesselType: projectData.vesselType || 'Embarcación',
      dateCreated: new Date().toISOString(),
      dateModified: new Date().toISOString(),
      thumbnail: projectData.thumbnail || '',
      status: 'draft',
      experiences: projectData.experiences || [],
      scenes: projectData.scenes || {},
      hotspotContents: projectData.hotspotContents || {},
      maps: projectData.maps || {},
      statistics: {
        totalScenes: 0,
        totalHotspots: 0,
        totalContents: 0,
        totalVisits: 0
      },
      settings: {
        primaryColor: '#003d82',
        secondaryColor: '#0057b8',
        accentColor: '#3b82f6',
        defaultHfov: 140,
        autoRotate: true
      }
    };
    
    return this.saveProject(newProject);
  }

  // Eliminar proyecto
  deleteProject(projectId) {
    const projects = this.getAllProjects();
    const filtered = projects.filter(p => p.id !== projectId);
    
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(filtered));
      
      // Si se eliminó el proyecto activo, establecer otro como activo
      const activeId = localStorage.getItem(this.activeProjectKey);
      if (activeId === projectId && filtered.length > 0) {
        this.setActiveProject(filtered[0].id);
      }
      
      return { success: true };
    } catch (error) {
      console.error('Error deleting project:', error);
      return { success: false, error: error.message };
    }
  }

  // Duplicar proyecto
  duplicateProject(projectId) {
    const original = this.getProjectById(projectId);
    if (!original) {
      return { success: false, error: 'Project not found' };
    }
    
    const duplicate = {
      ...original,
      id: generateUUID(),
      name: `${original.name} (Copia)`,
      dateCreated: new Date().toISOString(),
      dateModified: new Date().toISOString(),
      status: 'draft'
    };
    
    return this.saveProject(duplicate);
  }

  // Exportar proyecto a JSON
  exportProject(projectId) {
    const project = this.getProjectById(projectId);
    if (!project) {
      return null;
    }
    
    const dataStr = JSON.stringify(project, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${project.name.replace(/\s+/g, '_')}_${Date.now()}.json`;
    link.click();
    
    URL.revokeObjectURL(url);
    return { success: true };
  }

  // Importar proyecto desde JSON
  importProject(jsonData) {
    try {
      const project = typeof jsonData === 'string' ? JSON.parse(jsonData) : jsonData;
      
      // Generar nuevo ID para evitar conflictos
      project.id = generateUUID();
      project.dateCreated = new Date().toISOString();
      project.dateModified = new Date().toISOString();
      
      return this.saveProject(project);
    } catch (error) {
      console.error('Error importing project:', error);
      return { success: false, error: 'Invalid project file' };
    }
  }

  // Obtener estadísticas generales
  getGlobalStats() {
    const projects = this.getAllProjects();
    
    return {
      totalProjects: projects.length,
      activeProjects: projects.filter(p => p.status === 'active').length,
      draftProjects: projects.filter(p => p.status === 'draft').length,
      totalScenes: projects.reduce((sum, p) => sum + (p.statistics?.totalScenes || 0), 0),
      totalHotspots: projects.reduce((sum, p) => sum + (p.statistics?.totalHotspots || 0), 0)
    };
  }
}

// Exportar instancia única del servicio
const projectService = new ProjectService();
export default projectService;
