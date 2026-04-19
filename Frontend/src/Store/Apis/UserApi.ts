import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { NewUser, User, SemiUser, NewAdminTypedUser } from "../../Types/types";

export const userapi = createApi({
  reducerPath: "userapi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5211/Backend/User/",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      const token = localStorage.getItem("token");
      if (token) headers.set("Authorization", `Bearer ${token}`);
      return headers;
    },
  }),
  tagTypes: ["User"],
  endpoints: (builder) => ({
    getAllUsers: builder.query<User[], void>({
      query: () => "/allUsers",
      providesTags: ["User"],
    }),
    getUserById: builder.query<User, void>({
      query: () => `getUserById`,
      providesTags: ["User"],
    }),
    getUserByEmail: builder.query<SemiUser, string>({
      query: (email: string) => `${email}`,
      providesTags: ["User"],
    }),
    registerUser: builder.mutation<void, NewUser>({
      query: (newUser: NewUser) => ({
        url: "register",
        method: "POST",
        body: newUser,
      }),
      invalidatesTags: ["User"],
    }),
    addNewUser: builder.mutation<void, NewAdminTypedUser>({
      query: (newUser: NewAdminTypedUser) => ({
        url: `addUserByAdmin`,
        method: "POST",
        body: JSON.stringify(newUser),
      }),
      invalidatesTags: ["User"],
    }),
    updateUser: builder.mutation<void, {userId: number, updatedUser: NewAdminTypedUser}>({
      query: ({userId, updatedUser}) => ({
        url: `/${userId}`,
        method: "PUT",
        body: updatedUser,
      }),
      invalidatesTags: ["User"],
    }),
    removeUser: builder.mutation<void, number>({
      query: (userId: number) => ({
        url: `${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["User"],
    }),
    changeUserRequestAccess: builder.mutation<void, { userId: number; adminId: number; status: number }>({
      query: ({ userId, adminId, status }) => ({
        url: `alterRequestAccess/${userId}`,
        method: "PUT",
        body: { adminId, status },
      }),
      invalidatesTags: ["User"],
    }),
    changeAdminRequestAccess: builder.mutation<void, { userId: number; adminId: number; status: number }>({
      query: ({ userId, adminId, status }) => ({
        url: `alterAdminRequestAccess/${userId}`,
        method: "PUT",
        body: { adminId, status },
      }),
      invalidatesTags: ["User"],
    }),
    requestResourceAccess: builder.mutation<User, void>({
      query: () => ({
        url: `requestAccess`,
        method: "PUT",
      }),
      invalidatesTags: ["User"],
    }),
    requestAdminAccess: builder.mutation<void, void>({
      query: () => ({
        url: `requestAdminAccess`,
        method: "PUT",
      }),
      invalidatesTags: ["User"],
    }),
  }),
});

export const {
  useGetAllUsersQuery,
  useGetUserByIdQuery,
  useLazyGetUserByIdQuery,
  useGetUserByEmailQuery,
  useLazyGetUserByEmailQuery,
  useAddNewUserMutation,
  useUpdateUserMutation,
  useRegisterUserMutation,
  useRequestResourceAccessMutation,
  useRequestAdminAccessMutation,
  useRemoveUserMutation,
  useChangeUserRequestAccessMutation,
  useChangeAdminRequestAccessMutation
} = userapi;
export default userapi;
