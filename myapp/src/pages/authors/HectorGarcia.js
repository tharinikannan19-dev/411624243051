import { Link } from "react-router-dom";

function HectorGarcia() {
  return (
    <div>
      <h1>Hector Garcia</h1>

      <p><b>Country:</b> Spain</p>

      <p><b>Famous Books:</b> Ikigai</p>

      <p>
        Hector Garcia is an author known for writing about Japanese culture,
        happiness, and lifestyle.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default HectorGarcia;
