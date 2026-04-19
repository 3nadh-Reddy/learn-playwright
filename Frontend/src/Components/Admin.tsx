import { useState } from "react";
import { type AdminOptions } from "../Types/types";
import { useGetAllUsersQuery } from "../Store/Apis/UserApi";
import { mapApiUsersToReduxUsers } from "../../Utils/Utils";
import UserList from "./UserList";
import RequestsForAdmin from "./RequestsForAdmin";
import "../Styles/Me.css";
import "../Styles/Admin.css";

export default function Admin() {
  const [selectedOption, setSelectedOption] = useState<AdminOptions>("Users");
  const { data: users } = useGetAllUsersQuery();
  const mappedUsers = mapApiUsersToReduxUsers(users ?? []);
  const renderContent = () => {
    switch (selectedOption) {
      case "Users":
        return <UserList allUsers={mappedUsers} />;
      case "Requests":
        return <RequestsForAdmin allUsers={mappedUsers} />;
      default:
        return null;
    }
  };

  return (
    <div className="me-container">
      <div className="me-nav">
        <div className={`me-nav-option${selectedOption === "Users" ? " active" : ""}`} onClick={() => setSelectedOption("Users")}>
          Users
        </div>
        <div className={`me-nav-option${selectedOption === "Requests" ? " active" : ""}`} onClick={() => setSelectedOption("Requests")}>
          Requests
        </div>
      </div>
      <div className="me-content">{renderContent()}</div>
    </div>
  );
}