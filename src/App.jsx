import { useEffect, useState } from "react";
import Greeting from "./Greeting";
import ReadingList from "./ReadingList";
import ThemeToggle from "./ThemeToggle";
import styles from "./App.module.css";

export default function App() {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("theme") || "dark"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  }

  return (
    <main className={styles.main}>
      <div className={styles.header}>
        <Greeting name="Jeff" />
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </div>
      <ReadingList />
    </main>
  );
}
