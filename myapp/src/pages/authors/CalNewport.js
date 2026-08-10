import { Link } from "react-router-dom";

function CalNewport() {
  return (
    <div>
      <h1>Cal Newport</h1>

      <p><b>Country:</b> USA</p>

      <p><b>Famous Books:</b> Deep Work</p>

      <p>
        Cal Newport is a computer science professor and author known for books
        on productivity and focus.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default CalNewport;
