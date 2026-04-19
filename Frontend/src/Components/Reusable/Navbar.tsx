import { useSelector, useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { setUser, initialUserState } from "../../Store/Slices/UserSlice";
import { persistor } from "../../Store/store";
import Logo from "../../../public/logo.jpg";
import { UserRoleEnum, type NavbarProps } from "../../Types/types";
import "../../Styles/Navbar.css";

export default function Navbar({ routes }: NavbarProps) {
  const user = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const handleLogout = () => {
    dispatch(setUser(initialUserState));
    persistor.purge().then(() => {
      persistor.persist();
      alert("You have been logged out.");
      navigate("/login");
    });
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <img src={Logo} alt="MindOverflow Logo" className="logo-image" />
        <h2>MindOverFlow</h2>
      </div>
      <div className="navbar-links">
        {routes.map((route) => (
          <NavLink key={route.name} to={route.path} className="navbar-link">
            {route.name}
          </NavLink>
        ))}
      </div>
      {user.Role === UserRoleEnum.Guest ? (
        <div
          className="navbar-user"
          style={{ visibility: user.Role === UserRoleEnum.Guest ? "visible" : "hidden" }}
        >
          <NavLink to="/Login" className="navbar-user-login">{" "}Login{" "}</NavLink>
          <NavLink to="/Register" className="navbar-user-signup">{" "}Sign Up{" "}</NavLink>
        </div>
      ) : (
        <div
          className="navbar-user"
          style={{ visibility: user.Role === UserRoleEnum.User || user.Role === UserRoleEnum.Admin ? "visible" : "hidden" }}
        >
          <span className="navbar-username">Hello, {user.UserName}</span>
          <div className="navbar-user-login" onClick={handleLogout}>{" "}Logout{" "}</div>
        </div>
      )}
    </nav>
  );
}