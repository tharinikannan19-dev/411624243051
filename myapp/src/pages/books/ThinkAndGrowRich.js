import { Link } from "react-router-dom";

function ThinkAndGrowRich() {
  return (
    <div>
      <h1>Think and Grow Rich</h1>

      <p><b>Author:</b> Napoleon Hill</p>

      <p><b>Genre:</b> Motivation</p>

      <p>
        A classic book that shares principles followed by many successful
        people.
      </p>

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/deep-work">Previous</Link>
      {" | "}
      <Link to="/books/atomic-habits">Next</Link>
    </div>
  );
}

export default ThinkAndGrowRich;
