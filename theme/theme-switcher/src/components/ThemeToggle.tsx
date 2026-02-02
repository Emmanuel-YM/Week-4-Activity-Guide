import React from "react";
import { useTheme } from "../context/ThemeContext";
import styles from "./ThemeToggle.module.css";
import { DARK_THEME, LIGHT_THEME } from "../constants/theme";

const ThemeToggle = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className={styles.toggleButton} onClick={toggleTheme}>
      Switch to {theme === LIGHT_THEME ? DARK_THEME : LIGHT_THEME} Mode
    </button>
  );
};

export default ThemeToggle;
