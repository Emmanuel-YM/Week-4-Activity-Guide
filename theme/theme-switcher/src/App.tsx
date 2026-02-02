import React from "react";
import { ThemeProvider, useTheme } from "./context/ThemeContext";
import Navbar from "./components/Navbar";
import styles from "./App.module.css";
import { LIGHT_THEME } from "./constants/theme";
import TaskManager from "./components/TaskManager";

const AppContent = () => {
  const { theme } = useTheme();
  return (
    <div
      className={`${styles.appContainer} ${
        theme === LIGHT_THEME ? styles.appLight : styles.appDark
      }`}
    >
      <Navbar />
      <TaskManager />
    </div>
  );
};

const App = () => {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
};

export default App;
