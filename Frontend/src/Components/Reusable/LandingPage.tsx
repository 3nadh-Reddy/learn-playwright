import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import "../../Styles/Home.css";

export default function LandingPage({ routes }: { routes: { name: string; path: string }[] }) {
  return (
    <div className="home-container">
      <div className="home-container-top">
        <Navbar routes={routes} />
      </div>
      <Outlet />
    </div>
  );
}