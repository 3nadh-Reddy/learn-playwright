import UserProfile from "./UserProfile";
import HomeQuestionsDisplay from "./HomeQuestion";
import PostQuestion from "./Reusable/PostQuestion";
import { useSelector } from "react-redux";
import type { User } from "../Types/types";
import "../Styles/Home.css";

export default function UserHome() {
  const user: User = useSelector((state: any) => state.user);
  return (
    <div className="home-container-bottom">
      <UserProfile user={user} canEditOrDelete={false} />
      <HomeQuestionsDisplay user={user} />
      <PostQuestion user={user} />
    </div>
  );
}