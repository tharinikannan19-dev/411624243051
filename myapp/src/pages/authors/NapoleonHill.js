import { Link } from "react-router-dom";

function NapoleonHill() {
  return (
    <div>
      <h1>Napoleon Hill</h1>

      <p><b>Country:</b> USA</p>

      <p><b>Famous Books:</b> Think and Grow Rich</p>

      <p>
        Napoleon Hill was an American author whose books inspired millions to
        achieve personal and financial success.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default NapoleonHill;
