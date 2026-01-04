import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="bg-red-600 text-white p-4 flex justify-between">
      <h1 className="font-bold text-xl">Habesha Community</h1>
      <div className="space-x-4">
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        <Link to="/classes">Classes</Link>
        <Link to="/forum">Forum</Link>
      </div>
    </nav>
  );
}

export default Navbar;
