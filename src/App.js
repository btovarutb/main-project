import React, { useState, useEffect } from "react";
import Scene from "./components/scena";
import RotateWarning from "./components/RotateWarning";
import ExperienceSelector from "./components/ExperienceSelector";
import ProjectDetails from "./components/ProjectDetails";
import ProjectManager from "./components/ProjectManager";
import "./styles/index.css";

function App() {
  const [currentView, setCurrentView] = useState('manager'); // 'manager', 'selector', 'details', 'experience'
  const [selectedExperience, setSelectedExperience] = useState(null);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    // Aplicar o remover clase dark-mode en el body
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const handleSelectProject = (project) => {
    // Cargar proyecto seleccionado y mostrar selector de experiencias
    setCurrentView('selector');
  };

  const handleCreateNewProject = () => {
    // TODO: Implementar creación de proyecto en Fase 5
    alert('Funcionalidad de creación de proyectos - Próximamente en Fase 5');
  };

  const handleExperienceSelect = (experienceId) => {
    setSelectedExperience(experienceId);
    setCurrentView('experience');
  };

  const handleBackToSelector = () => {
    setCurrentView('selector');
    setSelectedExperience(null);
  };

  const handleViewDetails = () => {
    setCurrentView('details');
  };

  const handleBackFromDetails = () => {
    setCurrentView('manager');
  };

  const handleBackToManager = () => {
    setCurrentView('manager');
  };

  return (
    <div className="App">
      <RotateWarning />
      
      {currentView === 'manager' && (
        <ProjectManager 
          onSelectProject={handleSelectProject}
          onCreateNew={handleCreateNewProject}
          onViewDetails={handleViewDetails}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      )}
      
      {currentView === 'selector' && (
        <ExperienceSelector 
          onExperienceSelect={handleExperienceSelect}
          onViewDetails={handleViewDetails}
          onBackToManager={handleBackToManager}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      )}
      
      {currentView === 'details' && (
        <ProjectDetails 
          onBack={handleBackFromDetails}
        />
      )}
      
      {currentView === 'experience' && (
        <Scene
          selectedExperience={selectedExperience}
          onBackToSelector={handleBackToSelector}
          darkMode={darkMode}
          onToggleDarkMode={toggleDarkMode}
        />
      )}
    </div>
  );
}

export default App;
