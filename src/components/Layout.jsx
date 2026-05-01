import { Outlet, Link } from "react-router-dom";
import "./layout.css";

function Layout() {
  return (
    <div className="layout">

      <div className="sidebar">
        <h2>Dashboard</h2>

        <ul>
          <li><Link to="/">Admin</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/books">Orders</Link></li>
          <li><Link to="/settings">Settings</Link></li>
        </ul>
      </div>

      <div className="main">
        <Outlet />
      </div>

    </div>
  );
}

export default Layout;