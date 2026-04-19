import type { JSX } from "react/jsx-dev-runtime";

export type ProtectedRouteProps = {
  children?: JSX.Element;
  requiredRole?: (typeof UserRoleEnum)[keyof typeof UserRoleEnum];
};

export type RedirectProps = {
  children: JSX.Element;
};

export type ApprovalStatus =
  | "Pending"
  | "Approved"
  | "Revoked"
  | "None"
  | "Rejected";

export const ApprovalStatusEnum = {
  Pending: "Pending",
  Approved: "Approved",
  Revoked: "Revoked",
  None: "None",
  Rejected: "Rejected",
} as const;

export type ApprovalStatusEnum =
  (typeof ApprovalStatusEnum)[keyof typeof ApprovalStatusEnum];

export type UserRole = "User" | "Admin" | "Guest";

export const UserRoleEnum = {
  User: "User",
  Admin: "Admin",
  Guest: "Guest",
} as const;

export type ConversationStatus = "Active" | "Ended" | null;

export const ConversationStatusEnum = {
  Active: "Active",
  Ended: "Ended",
  Null: null,
} as const;

export type User = {
  Id: number | null;
  UserName: string;
  Email: string;
  CreatedAt: Date | null;
  Role: UserRole;
  AdminRequestStatus: ApprovalStatus;
  AdminRequestAcceptedBy: string;
  AdminRequestAcceptedAt: Date | null;
  AccessRequestStatus: ApprovalStatus;
  AccessRequestAcceptedBy: string;
  AccessRequestAcceptedAt: Date | null;
  QuestionCount: number;
  AnswerCount: number;
  UserQuestions: Question[];
  UserAnswers: Answer[];
};

export type publicUser = {
  Id: number | null;
  UserName: string;
  Email: string;
  CreatedAt: Date | null;
  Role: UserRole;
  AdminRequestStatus: ApprovalStatus;
  AccessRequestStatus: ApprovalStatus;
};

export type publicMiniUser = {
  Id: number | null;
  UserName: string;
  Email: string;
};

export type NewUser = {
  userName: string;
  email: string;
  password: string;
};

export type NewAdminTypedUser = {
  userName: string;
  email: string;
  role?: number;
  accessRequestStatus: number;
  dbAdminRequestStatus: number;
  password: string;
};

export type UserEmail = {
  Email: string;
};

export type SemiUser = {
  id: number;
  userName: string;
  email: string;
  createdAt: string;
  role: number;
  dbAdminRequestStatus: number;
  accessRequestStatus: number;
};

export type Question = {
  Id: number;
  Title: string;
  Content: string;
  CreatedAt: Date;
  UpdatedAt: Date;
  Author: User | null;
  Status: ConversationStatus;
  Answers: Answer[];
};

export type publicQuestion = {
  Id: number;
  Title: string;
  Content: string;
  CreatedAt: Date;
  UpdatedAt: Date;
  QuestionAuthor: publicUser | null;
  Status: ConversationStatus;
  AnswerCount: number;
  Answers?: publicAnswer[];
};

export type UpdateQuestion = {
  title: string;
  content: string;
  status: number;
};

export type PostQuestion = {
  title: string;
  content: string;
  authorId?: number;
};

export type Answer = {
  Id: number;
  Content: string;
  CreatedAt: Date;
  UpdatedAt: Date;
  Author: User;
  QuestionId: number;
  Question: Question;
  Upvotes: number;
  Downvotes: number;
};

export type publicAnswer = {
  Id: number;
  Content: string;
  CreatedAt: Date;
  UpdatedAt: Date;
  AuthorId: number | null;
  AnswerAuthor: publicMiniUser | null;
  QuestionId: number;
  Upvotes: number;
  Downvotes: number;
};

export type PostAnswer = {
  content: string;
  authorId: number;
  questionId: number;
};

export type UpdateAnswer = {
  content: string;
};

export interface LoginResponse {
  token: string;
  user: {
    id: string;
    email: string;
  };
}

export type NavbarProps = {
  routes: { name: string; path: string }[];
};

export type UserOptions = "questions" | "answers" | "requests";

export type AdminOptions = "Users" | "Requests";

export type QuestionCardProps = {
  question: Question;
  canEditOrDelete: boolean;
};

export type EditQuestionCardProps = {
  editingQuestion: Question | publicQuestion;
  setEditingQuestion: React.Dispatch<
    React.SetStateAction<Question | publicQuestion | null>
  >;
  handleUpdateQuestion: (currentQuestion: Question | publicQuestion) => void;
};

export type EditAnswerCardProps = {
  editingAnswer: Answer | publicAnswer;
  setEditingAnswer: React.Dispatch<
    React.SetStateAction<Answer | publicAnswer | null>
  >;
  handleUpdateAnswer: (currentAnswer: Answer | publicAnswer) => void;
};

// export type EditCardProps = {
//   curState: Question | Answer | publicQuestion | publicAnswer;
//   setCurState: React.Dispatch<React.SetStateAction<Question | Answer | publicQuestion | publicAnswer | null>>;
//   handleSubmit: (currentState: Question | Answer | publicQuestion | publicAnswer) => void;
//   isQuestion: boolean;
// };

export interface EditCardProps {
  curState: Question | publicQuestion | Answer | publicAnswer | null;
  setCurState: React.Dispatch<
    React.SetStateAction<
      Question | publicQuestion | Answer | publicAnswer | null
    >
  >;
  handleSubmit: (
    state: Question | publicQuestion | Answer | publicAnswer | null
  ) => void;
  isQuestion?: boolean;
}

export type PublicQuestionCardProps = {
  question: publicQuestion;
  canEditOrDelete: boolean;
};

export interface MyRequestsProps {
  user: User;
}

export type SearchBarProps = {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
  usedFor: "question" | "user";
};

export type PublicAnswerCardProps = {
  answer: publicAnswer;
  canEditOrDelete: boolean;
};

export type RequestsForAdminProps = {
  allUsers: User[] | undefined;
};
