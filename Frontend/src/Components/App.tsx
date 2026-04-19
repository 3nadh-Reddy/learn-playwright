import { Provider, useSelector } from "react-redux";
import { BrowserRouter, Routes, Route, Navigate, Outlet } from "react-router-dom";
import Login from "./Login.tsx";
import Register from "./Register.tsx";
import LandingPage from "./Reusable/LandingPage.tsx";
import Admin from "./Admin.tsx";
import store from "../Store/store.ts";
import type { RootState } from "../Store/store";
import Me from "./Me.tsx";
import About from "./About.tsx";
import UserHome from "./Home.tsx";
import PublicQuestion from "./PublicQuestion.tsx";
import { UserRoutes, AdminRoutes } from "../Routes/Routes.ts";
import { UserRoleEnum, type ProtectedRouteProps, type RedirectProps } from "../Types/types.ts";
import "../Styles/App.css";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RedirectToRoleBasedPage><Login /></RedirectToRoleBasedPage>} />

          <Route path="/Login" element={<RedirectToRoleBasedPage><Login /></RedirectToRoleBasedPage>}/>
          
          <Route path="/Register" element={<RedirectToRoleBasedPage><Register /></RedirectToRoleBasedPage>}/>

            <Route path="/User" element={<LandingPage routes={UserRoutes} />}>
              <Route index element={<Navigate to="Home" replace />} />
              <Route path="Home" element={<UserHome />} />
              <Route path="Me" element={<Me />} />
              <Route path="Leaderboard" element={<About />} />
              <Route path="About" element={<About />} />
            </Route>

          <Route path="/Admin" element={<ProtectedRoute requiredRole={UserRoleEnum.Admin}><LandingPage routes={AdminRoutes} /></ProtectedRoute>}>
            <Route index element={<Navigate to="Home" replace />} />
            <Route path="Home" element={<UserHome />} />
            <Route path="Me" element={<Me />} />
            <Route path="MyPrivilages" element={<Admin />} />
            <Route path="Leaderboard" element={<About />} />
            <Route path="About" element={<About />} />
          </Route>

          <Route path="/question/:id" element={<ProtectedRoute><PublicQuestion /></ProtectedRoute>}/>

          <Route path="*" element={<ProtectedRoute><Navigate to="/" replace /></ProtectedRoute>} />

        </Routes>
      </BrowserRouter>
    </Provider>
  );
}


function RedirectToRoleBasedPage({ children }: RedirectProps) {
  const user = useSelector((state: RootState) => state.user);
  if (user) {
    if (user.Role === UserRoleEnum.Admin) return <Navigate to="/Admin" replace />;
    if (user.Role === UserRoleEnum.User ) return <Navigate to="/User" replace />;
  }
  return children;
}


function ProtectedRoute({children, requiredRole}: ProtectedRouteProps) {
  const user = useSelector((state: RootState) => state.user);

  if (!user) return <Navigate to="/Login" replace />;

  if (requiredRole && user.Role !== requiredRole) {
    if (user.Role === UserRoleEnum.Admin) return <Navigate to="/Admin/Home" replace />;
    if (user.Role === UserRoleEnum.User || user.Role === UserRoleEnum.Guest) return <Navigate to="/User/Home" replace />;
    return <Navigate to="/Login" replace />;
  }

  if (user.Role === UserRoleEnum.Guest) {
    return <Navigate to="/User/Home" replace />;
  }

  if (children) return children;
  return <Outlet />;
}