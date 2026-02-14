import { Link } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

function Header() {
  const { user } = useContext(UserContext);

  return (
    <nav className="navbar">
      <div className="logo">JobPortal</div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/applications">Applications</Link>
        <Link to="/profile">Profile</Link>
      </div>

      <div className="user-info">
        <strong>{user.name}</strong>
        <span>{user.email}</span>
      </div>
    </nav>
  );
}

export default Header;
