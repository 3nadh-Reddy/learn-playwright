import { type NewAdminTypedUser } from "../../Types/types";

export default function EditProfileCard({ editingUser, setEditingUser, SetAddUser, handleAdd, handleEdit }: { editingUser: NewAdminTypedUser | null; setEditingUser: React.Dispatch<React.SetStateAction<NewAdminTypedUser | null>>; SetAddUser: React.Dispatch<React.SetStateAction<boolean>>; handleAdd: (user: NewAdminTypedUser) => void; handleUpdate?: (user: NewAdminTypedUser) => void; handleEdit: (user: NewAdminTypedUser) => void; }) {
    return (
        <div className="user-edit-card">
          <h3>Edit User</h3>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (editingUser && handleAdd) {
                handleAdd(editingUser);
              }
              if (editingUser && handleEdit) {
                handleEdit(editingUser);
              }
            }}
          >
            <div>
              <label>Username:</label>
              <input
                type="text"
                name="username"
                value={editingUser?.userName ?? ""}
                onChange={(e) =>
                  setEditingUser((prev) =>
                    prev
                      ? { ...prev, userName: e.target.value }
                      : {
                          userName: e.target.value,
                          email: "",
                          role: 0,
                          accessRequestStatus: 0,
                          dbAdminRequestStatus: 0,
                          password: "",
                        }
                  )
                }
              />
            </div>
            <div>
              <label>Email:</label>
              <input
                type="email"
                name="email"
                value={editingUser?.email ?? ""}
                onChange={(e) =>
                  setEditingUser((prev) =>
                    prev
                      ? { ...prev, email: e.target.value }
                      : {
                          userName: "",
                          email: e.target.value,
                          role: 0,
                          accessRequestStatus: 0,
                          dbAdminRequestStatus: 0,
                          password: "",
                        }
                  )
                }
              />
            </div>
            <div>
              <label>Access Request Status:</label>
              <select
                name="accessRequestStatus"
                value={editingUser?.accessRequestStatus ?? ""}
                onChange={(e) =>
                  setEditingUser((prev) =>
                    prev
                      ? { ...prev, accessRequestStatus: Number(e.target.value) }
                      : {
                          userName: "",
                          email: "",
                          role: 0,
                          accessRequestStatus: Number(e.target.value),
                          dbAdminRequestStatus: 0,
                          password: "",
                        }
                  )
                }
              >
                <option value="">Select status</option>
                <option value={0}>Pending</option>
                <option value={1}>Approved</option>
                <option value={2}>Rejected</option>
              </select>
            </div>
            <div>
              <label>Admin Request Status:</label>
              <select
                name="adminRequestStatus"
                value={editingUser?.dbAdminRequestStatus ?? ""}
                onChange={(e) =>
                  setEditingUser((prev) =>
                    prev
                      ? {
                          ...prev,
                          dbAdminRequestStatus: Number(e.target.value),
                        }
                      : {
                          userName: "",
                          email: "",
                          role: 0,
                          accessRequestStatus: 0,
                          dbAdminRequestStatus: Number(e.target.value),
                          password: "",
                        }
                  )
                }
              >
                <option value="">Select status</option>
                <option value={0}>Pending</option>
                <option value={1}>Approved</option>
                <option value={2}>Rejected</option>
              </select>
            </div>
            <div>
              <label>Password:</label>
              <input
                type="password"
                name="password"
                value={editingUser?.password ?? ""}
                onChange={(e) =>
                  setEditingUser((prev) =>
                    prev
                      ? { ...prev, password: e.target.value }
                      : {
                          userName: "",
                          email: "",
                          role: 0,
                          accessRequestStatus: 0,
                          dbAdminRequestStatus: 0,
                          password: e.target.value,
                        }
                  )
                }
              />
            </div>
            <button type="submit">Add</button>
            <button
              type="button"
              onClick={() => {
                SetAddUser(false);
                setEditingUser(null);
              }}
            >
              Cancel
            </button>
          </form>
        </div>
    );
}