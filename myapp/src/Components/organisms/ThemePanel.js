import { useState, useEffect } from "react";
import Theme from "../../Services/Theme";
import ThemeLabel from "../molecules/ThemeLabel";
import Button from "../atoms/Button";

function ThemePanel() {

  const [theme, setTheme] = useState(Theme.getTheme());

  useEffect(() => {

    Theme.attach(setTheme);

    return () => Theme.detach(setTheme);

  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <ThemeLabel theme={theme} />

      <Button
        text="Toggle Theme"
        onClick={() => Theme.toggleTheme()}
      />
    </div>
  );
}

export default ThemePanel;