import { useState, useEffect } from "react";
import Theme from "../../Services/Theme";

function Content() {

  const [theme, setTheme] = useState(Theme.getTheme());

  useEffect(() => {

    Theme.attach(setTheme);

    return () => Theme.detach(setTheme);

  }, []);

  return (
    <div
      style={{
        background: theme === "Light" ? "white" : "#444",
        color: theme === "Light" ? "black" : "white",
        padding: "40px"
      }}
    >
      <h2>Content Area</h2>
      <p>This content changes according to the theme.</p>
    </div>
  );
}

export default Content;