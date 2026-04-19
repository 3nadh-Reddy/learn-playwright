import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Answer, PostAnswer, UpdateAnswer } from "../../Types/types";
import { questionapi } from "./QuestionApi";

export const answerapi = createApi({
  reducerPath: "answerApi",
  tagTypes: ["Answer", "Question", "PostAnswer"],
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5211/Backend/Answer/",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    getAllAnswersWithQuestionAndAuthorByUserId: builder.query<Answer[], string>({
      query: (userId) => `answers/${userId}`,
      providesTags: ["Answer"],
    }),
    addNewAnswer: builder.mutation<void, { answer: PostAnswer }>({
      query: ({ answer }) => ({
        url: ``,
        method: "POST",
        body: answer,
      }),
      invalidatesTags: ["Answer", "Question", "PostAnswer"],
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          dispatch(questionapi.util.invalidateTags(["Question"]));
        } catch {}
      },
    }),
    updateAnswer: builder.mutation<void, { answerId: number; answer: UpdateAnswer }>({
      query: ({ answerId, answer }) => ({
        url: `${answerId}`,
        method: "PUT",
        body: answer,
      }),
      invalidatesTags: ["Answer"],
    }),
    deleteAnswer: builder.mutation<void, number>({
      query: (answerId) => ({
        url: `${answerId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Answer"],
    }),
  }),
});

export const {
  useGetAllAnswersWithQuestionAndAuthorByUserIdQuery,
  useAddNewAnswerMutation,
  useUpdateAnswerMutation,
  useDeleteAnswerMutation,
} = answerapi;
export default answerapi;
