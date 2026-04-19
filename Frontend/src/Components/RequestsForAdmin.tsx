import { useState, useEffect } from "react";
import { ApprovalStatusEnum, type RequestsForAdminProps, type ApprovalStatus } from "../Types/types";
import { formatDate, approvalStatusToNumber } from "../../Utils/Utils";
import { useChangeUserRequestAccessMutation, useChangeAdminRequestAccessMutation } from "../Store/Apis/UserApi";
import { useSelector } from "react-redux";
import SearchBar from "./SearchBar";
import noUsers from "../Assets/noUsers.webp";
import "../Styles/Requests.css";

export default function RequestsForAdmin({ allUsers }: RequestsForAdminProps) {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const filteredUsers = allUsers?.filter(user => user.UserName.toLowerCase().includes(searchTerm.toLowerCase()));
    const adminId: number = useSelector((state: any) => state.user.Id);
    const [changeUserRequestAccess] = useChangeUserRequestAccessMutation();
    const [changeAdminRequestAccess] = useChangeAdminRequestAccessMutation();
    const [adminRequestStatuses, setAdminRequestStatuses] = useState<{ [userId: number]: ApprovalStatus }>({});
    const [accessRequestStatuses, setAccessRequestStatuses] = useState<{ [userId: number]: ApprovalStatus }>({});

    useEffect(() => {
        if (allUsers) {
            const adminStatuses: { [userId: number]: ApprovalStatus } = {};
            const accessStatuses: { [userId: number]: ApprovalStatus } = {};
            allUsers.forEach(user => {
                adminStatuses[user.Id!] = user.AdminRequestStatus;
                accessStatuses[user.Id!] = user.AccessRequestStatus;
            });
            setAdminRequestStatuses(adminStatuses);
            setAccessRequestStatuses(accessStatuses);
        }
    }, [allUsers]);

    const handleAdminRequestStatusChange = (userId: number, status: ApprovalStatus) => {
        setAdminRequestStatuses(prev => ({
            ...prev,
            [userId]: status
        }));
    };

    const handleAccessRequestStatusChange = (userId: number, status: ApprovalStatus) => {
        setAccessRequestStatuses(prev => ({
            ...prev,
            [userId]: status
        }));
    };

    const handleAdminRequestSubmit = (userId: number) => {
        const status = adminRequestStatuses[userId];
        const convertedStatus = approvalStatusToNumber(status);
        changeAdminRequestAccess({ userId, adminId, status: convertedStatus });
    };

    const handleAccessRequestSubmit = (userId: number) => {
        const status = accessRequestStatuses[userId];
        const convertedStatus = approvalStatusToNumber(status);
        changeUserRequestAccess({ userId, adminId, status: convertedStatus });
    };

    return (
        <div className="requests-admin">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} usedFor="user" />
            {filteredUsers && filteredUsers.length > 0 ? (
                <table className="requests-table">
                    <thead>
                        <tr>
                            <th>UserName</th>
                            <th>Role</th>
                            <th>Created At</th>
                            <th>Admin Request Status</th>
                            <th>Admin Request Accepted By</th>
                            <th>Admin Actions</th>
                            <th>Access Request Status</th>
                            <th>Access Request Accepted By</th>
                            <th>Access Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredUsers &&
                            filteredUsers.map((user, idx) => (
                                <tr key={idx}>
                                    <td>{user.UserName}</td>
                                    <td>{user.Role}</td>
                                    <td>{formatDate(user.CreatedAt ? user.CreatedAt.toString() : null)}</td>
                                    <td>{user.AdminRequestStatus}</td>
                                    <td>{user.AccessRequestAcceptedBy ? user.AdminRequestAcceptedBy : "-"}</td>
                                    <td>
                                        {user.AdminRequestStatus ? (
                                            <>
                                                <select
                                                    disabled={user.Id === adminId}
                                                    value={adminRequestStatuses[user.Id!]}
                                                    onChange={(e) => handleAdminRequestStatusChange(user.Id!, e.target.value as ApprovalStatus)}
                                                >
                                                    {Object.values(ApprovalStatusEnum)
                                                        .filter(
                                                            (status) =>
                                                                status !== ApprovalStatusEnum.None && status !== adminRequestStatuses[user.Id!]
                                                        )
                                                        .map((status) => (
                                                            <option key={status} value={status}>
                                                                {status}
                                                            </option>
                                                        ))}
                                                </select>
                                                <button
                                                    disabled={user.Id === adminId}
                                                    onClick={() =>
                                                        handleAdminRequestSubmit(user.Id!)
                                                    }
                                                >
                                                    Submit
                                                </button>
                                            </>
                                        ) : (
                                            <button disabled>{user.AdminRequestStatus}</button>
                                        )}
                                    </td>
                                    <td>{user.AccessRequestStatus}</td>
                                    <td>{user.AccessRequestAcceptedBy}</td>
                                    <td>
                                        {user.AccessRequestStatus ? (
                                            <>
                                                <select
                                                    disabled={user.Id === adminId}
                                                    value={accessRequestStatuses[user.Id!]}
                                                    onChange={(e) => handleAccessRequestStatusChange(user.Id!, e.target.value as ApprovalStatus)}
                                                >
                                                    {Object.values(ApprovalStatusEnum)
                                                        .filter(
                                                            (status) =>
                                                                status !== ApprovalStatusEnum.None && status !== accessRequestStatuses[user.Id!]
                                                        )
                                                        .map((status) => (
                                                            <option key={status} value={status}>
                                                                {status}
                                                            </option>
                                                        ))}
                                                </select>
                                                <button
                                                    disabled={user.Id === adminId}
                                                    onClick={() =>
                                                        handleAccessRequestSubmit(user.Id!)
                                                    }
                                                >
                                                    Submit
                                                </button>
                                            </>
                                        ) : (
                                            <button disabled>{user.AccessRequestStatus}</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                    </tbody>
                </table>
            ) : (
                <div className="no-users">
                    <p>No Users Found</p>
                    <img src={noUsers} alt="No users found" />
                </div>
            )}
        </div>
    );
}