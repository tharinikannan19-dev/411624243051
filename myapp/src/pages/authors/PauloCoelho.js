import { Link } from "react-router-dom";

function PauloCoelho() {
  return (
    <div>
      <h1>Paulo Coelho</h1>

      <p><b>Country:</b> Brazil</p>

      <p><b>Famous Books:</b> The Alchemist</p>

      <p>
        Paulo Coelho is a Brazilian novelist best known for writing inspiring
        and philosophical stories.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default PauloCoelho;
