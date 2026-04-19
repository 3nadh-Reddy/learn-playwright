import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { PostQuestion, publicQuestion, Question, UpdateQuestion } from "../../Types/types";

export const questionapi = createApi({
  reducerPath: "questionapi",
  baseQuery: fetchBaseQuery({
    baseUrl: "http://localhost:5211/Backend/Question/",
    prepareHeaders: (headers) => {
      headers.set("Content-Type", "application/json");
      const token = localStorage.getItem("token");
      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["Question"],
  endpoints: (builder) => ({
    getAllQuestions: builder.query<publicQuestion[], void>({
      query: () => "allquestions",
      providesTags: ["Question"],
    }),
    getAllQuestionsByUserId: builder.query<Question[], number>({
      query: (userId) => `questions/${userId}`,
      providesTags: ["Question"],
    }),
    getQuestionAlongWithAnswersAndAuthorsByQuestionId: builder.query<Question, number>({
      query: (questionId) => `${questionId}`,
      providesTags: ["Question"],
    }),
    postQuestion: builder.mutation<void, PostQuestion>({
      query: (question) => ({
        url: "",
        method: "POST",
        body: question,
      }),
      invalidatesTags: ["Question"],
    }),
    updateQuestion: builder.mutation<void, { questionId: number; question: UpdateQuestion }>({
      query: ({ questionId, question }) => ({
        url: `${questionId}`,
        method: "PUT",
        body: question,
      }),
      invalidatesTags: ["Question"],
    }),
    deleteQuestion: builder.mutation<void, number>({
      query: (questionId) => ({
        url: `${questionId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Question"],
    }),
  }),
});

export const {
  useGetAllQuestionsQuery,
  useGetAllQuestionsByUserIdQuery,
  useDeleteQuestionMutation,
  usePostQuestionMutation,
  useGetQuestionAlongWithAnswersAndAuthorsByQuestionIdQuery,
  useUpdateQuestionMutation,
} = questionapi;

export default questionapi;