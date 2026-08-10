import { useState, useEffect } from "react";
import Theme from "../../Services/Theme";

function Footer() {

  const [theme, setTheme] = useState(Theme.getTheme());

  useEffect(() => {

    Theme.attach(setTheme);

    return () => Theme.detach(setTheme);

  }, []);

  return (
    <footer
      style={{
        background: theme === "Light" ? "#ddd" : "#222",
        color: theme === "Light" ? "black" : "white",
        padding: "20px"
      }}
    >
      Footer - {theme} Theme
    </footer>
  );
}

export default Footer;
