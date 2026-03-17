import { Link } from "react-router-dom";
import {Navbar} from 'react-bootstrap'
function Header() {
  return (
    <nav className="navbar navbar-dark bg-primary px-4">
      <span className="navbar-brand d-flex align-items-center">
        <img src="/img/logo.png" alt="FPT Logo" width="80" height="40" className="me-2 rounded" />
        <Navbar.Brand>FreshFood Mart</Navbar.Brand>

        <Link className="text-white me-3" to="/">Home</Link>
        <Link className="text-white" to="/store">Store</Link>
    </span>
    </nav>
  );
}

export default Header;