import { Link } from "react-router-dom";
function Navigation() {
  return (
    <nav>
      <h2>Student App</h2>

      <Link to="/">Home</Link> | {""}
      <Link to="/about">About</Link> | {" "}
      <Link to="/contact">Contact</Link>
    </nav>
  );
}

export default Navigation;