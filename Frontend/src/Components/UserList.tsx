import { useState } from "react";
import { mapReduxUserToNewAdminTypedUser } from "../../Utils/Utils";
import UserProfile from "./UserProfile";
import { useAddNewUserMutation } from "../Store/Apis/UserApi";
import { ApprovalStatusEnum, UserRoleEnum, type NewAdminTypedUser, type RequestsForAdminProps, type User } from "../Types/types";
import { useSelector } from "react-redux";
import SearchBar from "./SearchBar";
import noUsers from "../Assets/noUsers.webp";
import "../Styles/UserList.css";

const initialEditingUser: User = {
  Id: null,
  UserName: "",
  Email: "",
  CreatedAt: null,
  Role: UserRoleEnum.User,
  AdminRequestStatus: ApprovalStatusEnum.None,
  AdminRequestAcceptedBy: "",
  AdminRequestAcceptedAt: null,
  AccessRequestStatus: ApprovalStatusEnum.None,
  AccessRequestAcceptedBy: "",
  AccessRequestAcceptedAt: null,
  QuestionCount: 0,
  AnswerCount: 0,
  UserQuestions: [],
  UserAnswers: [],
};

export default function UserList({ allUsers }: RequestsForAdminProps) {
  const curUser: User = useSelector((state: any) => state.user);
  const [addUser, setAddUser] = useState(false);
  const [searchTerm, setSearchTerm] = useState<string>("");
  const filteredUsers = allUsers?.filter(user => user.UserName.toLowerCase().includes(searchTerm.toLowerCase()));
  const [curPassword, setCurPassword] = useState<string>("");
  const [editingUser, setEditingUser] = useState<User>(initialEditingUser);
  const canEditOrDelete = curUser.Role === UserRoleEnum.Admin;
  const [addNewUser] = useAddNewUserMutation();

  const handleAddUser = () => {
    const mappedUser: NewAdminTypedUser = {
      ...mapReduxUserToNewAdminTypedUser(editingUser),
      userName: editingUser.UserName,
      email: editingUser.Email,
      password: curPassword,
      role: 0,
    };
    addNewUser(mappedUser);
    setAddUser(false);
    setEditingUser(initialEditingUser);
    setCurPassword("");
  };

  return (
    <div className="user-list-container">
      <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} usedFor="user" />
      <div
        className="user-list-header"
        onClick={() => {
          setAddUser(true);
          setEditingUser(initialEditingUser);
          setCurPassword("");
        }}
      >
        Add User
      </div>
      {addUser && (
        <div className="user-list-edit-card">
          <form
            onSubmit={e => {
              e.preventDefault();
              handleAddUser();
            }}
          >
            <div>
              <label>Username:</label>
              <input
                type="text"
                value={editingUser.UserName}
                onChange={e =>
                  setEditingUser(prev => ({
                    ...prev,
                    UserName: e.target.value,
                  }))
                }
                required
              />
            </div>
            <div>
              <label>Email:</label>
              <input
                type="email"
                value={editingUser.Email}
                onChange={e =>
                  setEditingUser(prev => ({
                    ...prev,
                    Email: e.target.value,
                  }))
                }
                required
              />
            </div>
            <div>
              <label>Password:</label>
              <input
                type="password"
                value={curPassword}
                onChange={e => setCurPassword(e.target.value)}
                required
              />
            </div>
            <div>
              <label>Access Request Status:</label>
                <select
                value={editingUser.AccessRequestStatus}
                onChange={e =>
                  setEditingUser(prev => ({
                  ...prev,
                  AccessRequestStatus: e.target.value as ApprovalStatusEnum,
                  }))
                }
                >
                <option value={ApprovalStatusEnum.None}>{ApprovalStatusEnum.None}</option>
                <option value={ApprovalStatusEnum.Approved}>{ApprovalStatusEnum.Approved}</option>
                </select>
            </div>
            <div>
              <label>Admin Request Status:</label>
              <select
                value={editingUser.AdminRequestStatus}
                onChange={e =>
                  setEditingUser(prev => ({
                    ...prev,
                    AdminRequestStatus: e.target.value as ApprovalStatusEnum,
                  }))
                }
              >
                <option value={ApprovalStatusEnum.None}>{ApprovalStatusEnum.None}</option>
                <option value={ApprovalStatusEnum.Approved}>{ApprovalStatusEnum.Approved}</option>
              </select>
            </div>
            <button type="submit">Add User</button>
            <button
              type="button"
              onClick={() => {
                setAddUser(false);
                setEditingUser(initialEditingUser);
                setCurPassword("");
              }}
            >
              Cancel
            </button>
          </form>
        </div>
      )}
      {filteredUsers && filteredUsers.length > 0 ? (
        filteredUsers.map((user, idx) => (
          <UserProfile key={user.Id ?? `user-${idx}`} user={user} canEditOrDelete={canEditOrDelete} />
        ))
      ) : (
        <div className="no-users">
          <p>No Users Found</p>
          <img src={noUsers} alt="No users found" />
        </div>
      )}
    </div>
  );
}