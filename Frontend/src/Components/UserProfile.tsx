import { useState } from "react";
import profile from "../Assets/profile.jpg";
import { ApprovalStatusEnum, UserRoleEnum, type NewAdminTypedUser, type User } from "../Types/types";
import { useUpdateUserMutation, useRemoveUserMutation } from "../Store/Apis/UserApi";
import { useSelector } from "react-redux";
import profileIcon from "../Assets/user.png";
import updateIcon from "../Assets/edit.png";
import deleteIcon from "../Assets/delete.png";
import accessIcon from "../Assets/access.png";
import emailIcon from "../Assets/email.png";
import calenderIcon from "../Assets/calendar.png";
import answerIcon from "../Assets/answer.png";
import questionIcon from "../Assets/question.png";
import { mapReduxUserToNewAdminTypedUser } from "../../Utils/Utils";
import "../Styles/UserProfile.css";

export default function UserProfile({ user, canEditOrDelete }: { user: User, canEditOrDelete: boolean}) {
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
  const userId = useSelector((state: any) => state.user.Id);
  const [editUser, setEditUser] = useState<boolean>(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [curPassword, setCurPassword] = useState<string>("");
  const [updateUser] = useUpdateUserMutation();
  const [removeUser] = useRemoveUserMutation();

  const handleEditUser = (user: User) => {
    setEditingUser(user);
    var updatedUser: NewAdminTypedUser = {
      ...mapReduxUserToNewAdminTypedUser(user),
      password: curPassword,
    };
    updateUser({userId: user.Id ?? 0, updatedUser});
    alert("Editing User: ");
    setEditUser(false);
  }

  const handleDeleteUser = (id: number | null) => {
    if (!id) return;
    removeUser(id);
    alert("Deleting User: " + id);
  }

  return (
    <div className="user-profile-container">
      {canEditOrDelete && (
        <div className="user-profile-actions">
          <div onClick={() => { setEditUser(true); setEditingUser(user); setCurPassword("") }}>
            <img src={updateIcon} alt="Edit" />
          </div>
          {user?.Id !== userId && (<div onClick={() => handleDeleteUser(user?.Id)}>
            <img src={deleteIcon} alt="Delete" />
          </div>)}
          {editUser && editingUser && (
            <form
              onSubmit={e => {
          e.preventDefault();
          handleEditUser(editingUser);
              }}
            >
              <div>
          <label>Username:</label>
          <input
            type="text"
            value={editingUser.UserName}
            onChange={e =>
              setEditingUser(prev => prev ? ({
                ...prev,
                UserName: e.target.value,
              }) : prev)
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
              setEditingUser(prev => prev ? ({
                ...prev,
                Email: e.target.value,
              }) : prev)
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
            placeholder="Opional"
            // required
          />
              </div>
              <div>
          <label>Access Request Status:</label>
          <select
            value={editingUser.AccessRequestStatus}
            onChange={e =>
              setEditingUser(prev => prev ? ({
                ...prev,
                AccessRequestStatus: e.target.value as ApprovalStatusEnum,
              }) : prev)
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
              setEditingUser(prev => prev ? ({
                ...prev,
                AdminRequestStatus: e.target.value as ApprovalStatusEnum,
              }) : prev)
            }
          >
            <option value={ApprovalStatusEnum.None}>{ApprovalStatusEnum.None}</option>
            <option value={ApprovalStatusEnum.Approved}>{ApprovalStatusEnum.Approved}</option>
          </select>
              </div>
              <div className="card-actions">
                <div onClick={() => handleEditUser(editingUser)}>Edit</div>
              <div
          onClick={() => {
            setEditUser(false);
            setEditingUser(initialEditingUser);
            setCurPassword("");
          }}
              >
          Cancel
              </div>
              </div>
            </form>
          )}
        </div>
      )}
      <div className="user-profile">
        <img src={profile} alt="Profile" className="user-profile-image" />
      </div>
      <div className="user-details">
        <div className="user-name">
          <span role="img" aria-label="user" style={{ marginRight: "8px" }}>
            <img src={profileIcon} alt="User" />
          </span>
          <b>{user.UserName == "" ? "Anonymous" : user.UserName}</b>
        </div>
        <div className="user-bio">
          <span role="img" aria-label="email" style={{ marginRight: "6px" }}>
            <img src={emailIcon} alt="Email" />
          </span>
          <b>Email:</b> {user.Email == "" ? "Anonymous" : user.Email}
        </div>
        <div className="user-bio">
          <span role="img" aria-label="role" style={{ marginRight: "6px" }}>
            <img src={accessIcon} alt="Role" />
          </span>
          <b>Role:</b> {user.Role}
        </div>
        <div className="user-bio">
          <span role="img" aria-label="calendar" style={{ marginRight: "6px" }}>
            <img src={calenderIcon} alt="Calendar" />
          </span>
          <b>Registered:</b>{" "}
          {user.CreatedAt
            ? new Date(user.CreatedAt).toLocaleDateString()
            : "N/A"}
        </div>
        <div className="user-bio">
          <span role="img" aria-label="question" style={{ marginRight: "6px" }}>
            <img src={questionIcon} alt="Question" />
          </span>
          <b>Questions Posted:</b> {user.QuestionCount}
        </div>
        <div className="user-bio">
          <span role="img" aria-label="answer" style={{ marginRight: "6px" }}>
            <img src={answerIcon} alt="Answer" />
          </span>
          <b>Answers Given:</b> {user.AnswerCount}
        </div>
      </div>
    </div>
  );
}