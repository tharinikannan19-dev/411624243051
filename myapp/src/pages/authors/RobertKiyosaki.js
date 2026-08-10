import { Link } from "react-router-dom";

function RobertKiyosaki() {
  return (
    <div>
      <h1>Robert Kiyosaki</h1>

      <p><b>Country:</b> USA</p>

      <p><b>Famous Books:</b> Rich Dad Poor Dad</p>

      <p>
        Robert Kiyosaki is a businessman and author who teaches financial
        literacy and investing.
      </p>

      <Link to="/authors">Back to Authors</Link>
    </div>
  );
}

export default RobertKiyosaki;
