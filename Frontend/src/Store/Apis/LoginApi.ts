import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { LoginResponse } from "../../Types/types";

export const loginapi = createApi({
    reducerPath: "loginapi",
    tagTypes: ["Login"],
    baseQuery: fetchBaseQuery({ 
        baseUrl: "http://localhost:5211/Backend/Login/",
        prepareHeaders: (headers) => {
            headers.set('Content-Type', 'application/json');
            return headers;
        }
    }),
    endpoints: (builder) => ({
        login: builder.mutation<LoginResponse, { email: string; password: string }>({
            query: (credentials) => ({
                url: "login",
                method: "POST",
                body: credentials,
            }),
            invalidatesTags: ["Login"],
        }),
    }),
});

export const { useLoginMutation } = loginapi;
export default loginapi;