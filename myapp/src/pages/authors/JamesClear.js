import { Link } from "react-router-dom";

function JamesClear() {
  return (
    <div>

      <h1>James Clear</h1>

      <p><b>Country:</b> USA</p>

      <p><b>Famous Books:</b> Atomic Habits</p>

      <p>
        James Clear is an author and speaker known for writing about habits,
        productivity, and continuous improvement.
      </p>

      <Link to="/authors">Back to Authors</Link>

    </div>
  );
}

export default JamesClear;
