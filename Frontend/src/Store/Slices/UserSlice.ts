import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../Types/types';
import { ApprovalStatusEnum, UserRoleEnum } from '../../Types/types';

const initialState: User = {
  Id: 0,
  UserName: '',
  Email: '',
  CreatedAt: null,
  Role: UserRoleEnum.Guest,
  AdminRequestStatus: ApprovalStatusEnum.None,
  AdminRequestAcceptedBy: '',
  AdminRequestAcceptedAt: null,
  AccessRequestStatus: ApprovalStatusEnum.None,
  AccessRequestAcceptedBy: '',
  AccessRequestAcceptedAt: null,
  QuestionCount: 0,
  AnswerCount: 0,
  UserQuestions: [],
  UserAnswers: []
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser: (state, action: PayloadAction<User>) => {
      Object.assign(state, action.payload);
    },
    clearUser: (state) => {
      Object.assign(state, initialState);
    },
    setUserAcessRequestStatus: (state, action: PayloadAction<{ userId: number; status: ApprovalStatusEnum }>) => {
      if (state.Id === action.payload.userId) {
        state.AccessRequestStatus = action.payload.status;
      }
    },
    setUserAdminRequestStatus: (state, action: PayloadAction<{ userId: number; status: ApprovalStatusEnum }>) => {
      if (state.Id === action.payload.userId) {
        state.AdminRequestStatus = action.payload.status;
      }
    },
  },
});

export const initialUserState = initialState;
export const { setUser, clearUser, setUserAcessRequestStatus, setUserAdminRequestStatus } = userSlice.actions;
export default userSlice.reducer;