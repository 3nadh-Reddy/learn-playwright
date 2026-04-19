import { UserRoleEnum, ApprovalStatusEnum, type MyRequestsProps } from "../Types/types";
import { getApprovalStatusLabel } from "../../Utils/Utils";
import {useRequestResourceAccessMutation, useRequestAdminAccessMutation} from "../Store/Apis/UserApi";
import { useDispatch } from "react-redux";
import { setUserAcessRequestStatus as setUserAccessRequestStatus, setUserAdminRequestStatus } from "../Store/Slices/UserSlice";

export default function MyRequests({ user }: MyRequestsProps) {
    const dispatch = useDispatch();
    const [requestResourceAccess] = useRequestResourceAccessMutation();
    const [requestAdminAccess] = useRequestAdminAccessMutation();

    const canDisplayAccessRequest = () => {
        return user.Role !== UserRoleEnum.Admin && (
                user.AccessRequestStatus === ApprovalStatusEnum.Revoked ||
                user.AccessRequestStatus === ApprovalStatusEnum.None ||
                user.AccessRequestStatus === ApprovalStatusEnum.Rejected
        );
    }

    const canDisplayAdminRequest = () => {
        return user.Role !== UserRoleEnum.Admin && (
            user.AdminRequestStatus === ApprovalStatusEnum.Revoked ||
            user.AdminRequestStatus === ApprovalStatusEnum.None ||
            user.AdminRequestStatus === ApprovalStatusEnum.Rejected
        );
    }

    const handleRequestAccess = () => {
        alert("Requesting access");
        requestResourceAccess();
        dispatch(setUserAccessRequestStatus({ userId: user.Id!, status: ApprovalStatusEnum.Pending }));
    }
    
    const handleRequestAdmin = () => {
        alert("Requesting admin status");
        requestAdminAccess();
        dispatch(setUserAdminRequestStatus({ userId: user.Id!, status: ApprovalStatusEnum.Pending }));
    }

    return (
        <div className="myrequests-container">
            <h2>My Requests</h2>
            <div className="request-options">
                {canDisplayAccessRequest() && <button onClick={handleRequestAccess}>Request Access</button>}
                {canDisplayAdminRequest() && <button onClick={handleRequestAdmin}>Request Admin Status</button>}
            </div>
            {!canDisplayAccessRequest() && !canDisplayAdminRequest() && <p>No actions available at this time.</p>}
            <div className="request-status">
                <h3>Status</h3>
                <ul>
                    <li>
                        Access Request: {getApprovalStatusLabel(user.AccessRequestStatus)}
                    </li>
                    {(user.AccessRequestStatus === ApprovalStatusEnum.Approved ||
                      user.AccessRequestStatus === ApprovalStatusEnum.Revoked ||
                      user.AccessRequestStatus === ApprovalStatusEnum.Rejected) && (
                        <>
                            <li>
                                Access Action Taken By: {user.AccessRequestAcceptedBy || "N/A"}
                            </li>
                            <li>
                                Access Action Taken At: {user.AccessRequestAcceptedAt ? (typeof user.AccessRequestAcceptedAt === "string" ? user.AccessRequestAcceptedAt : user.AccessRequestAcceptedAt.toLocaleString()) : "N/A"}
                            </li>
                        </>
                    )}
                    <li>
                        Admin Request: {getApprovalStatusLabel(user.AdminRequestStatus)}
                    </li>
                    {(user.AdminRequestStatus === ApprovalStatusEnum.Approved ||
                      user.AdminRequestStatus === ApprovalStatusEnum.Revoked ||
                      user.AdminRequestStatus === ApprovalStatusEnum.Rejected) && (
                        <>
                            <li>
                                Admin Action Taken By: {user.AdminRequestAcceptedBy || "N/A"}
                            </li>
                            <li>
                                Admin Action Taken At: {user.AdminRequestAcceptedAt ? (typeof user.AdminRequestAcceptedAt === "string" ? user.AdminRequestAcceptedAt : user.AdminRequestAcceptedAt.toLocaleString()) : "N/A"}
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </div>
    );
}