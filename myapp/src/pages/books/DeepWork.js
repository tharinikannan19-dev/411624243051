import { Link } from "react-router-dom";

function DeepWork() {
  return (
    <div>
      <h1>Deep Work</h1>

      <p><b>Author:</b> Cal Newport</p>

      <p><b>Genre:</b> Productivity</p>

      <p>
        Learn how focused work helps you achieve greater success in less time.
      </p>

      <Link to="/books">Back to Books</Link>

      <br /><br />

      <Link to="/books/ikigai">Previous</Link>
      {" | "}
      <Link to="/books/think-and-grow-rich">Next</Link>
    </div>
  );
}

export default DeepWork;