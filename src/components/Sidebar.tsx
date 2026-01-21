import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Sidebar = () => {
  const { logout } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">HR Admin</div>
      <nav className="sidebar__nav">
        <NavLink to="/" end className="sidebar__link">
          Dashboard
        </NavLink>
        <NavLink to="/users" className="sidebar__link">
          Users
        </NavLink>
        <NavLink to="/leaves" className="sidebar__link">
          Leaves
        </NavLink>
        <NavLink to="/payroll" className="sidebar__link">
          Payroll
        </NavLink>
        <NavLink to="/settings" className="sidebar__link">
          Settings
        </NavLink>
      </nav>
      <button className="sidebar__logout" onClick={logout}>
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;
