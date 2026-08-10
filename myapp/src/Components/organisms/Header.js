import { useState, useEffect } from "react";
import Theme from "../../Services/Theme";

function Header() {

  const [theme, setTheme] = useState(Theme.getTheme());

  useEffect(() => {

    Theme.attach(setTheme);

    return () => Theme.detach(setTheme);

  }, []);

  return (
    <header
      style={{
        background: theme === "Light" ? "#ddd" : "#222",
        color: theme === "Light" ? "black" : "white",
        padding: "20px"
      }}
    >
      <h2>Header - {theme} Theme</h2>
    </header>
  );
}

export default Header;
