import type {
  Answer,
  ApprovalStatus,
  ConversationStatus,
  NewAdminTypedUser,
  publicAnswer,
  publicMiniUser,
  publicQuestion,
  publicUser,
  Question,
  UpdateAnswer,
  UpdateQuestion,
  User,
  UserRole,
} from "../src/Types/types";
import { ApprovalStatusEnum, UserRoleEnum, ConversationStatusEnum } from "../src/Types/types";

export function mapApiUserToReduxUser(apiUser: any): User {
  var role: UserRole = mapNumberToUserRole(apiUser.role);
  var accessStatus: ApprovalStatus = mapNumberToApprovalStatus(apiUser.accessRequestStatus);
  var adminStatus: ApprovalStatus = mapNumberToApprovalStatus(apiUser.dbAdminRequestStatus);

  return {
    Id: apiUser.id ?? 0,
    UserName: apiUser.userName ?? "",
    Email: apiUser.email ?? "",
    CreatedAt: apiUser.createdAt ?? null,
    Role: role,
    AdminRequestStatus: adminStatus,
    AdminRequestAcceptedBy: apiUser.dbAdminRequestActionBy ?? "",
    AdminRequestAcceptedAt: apiUser.dbAdminRequestActionAt ?? null,
    AccessRequestStatus: accessStatus,
    AccessRequestAcceptedBy: apiUser.accessRequestActionBy ?? "",
    AccessRequestAcceptedAt: apiUser.accessRequestActionAt ?? null,
    QuestionCount: apiUser.questionCount ?? 0,
    AnswerCount: apiUser.answerCount ?? 0,
    UserQuestions: apiUser.userQuestions ?? [],
    UserAnswers: apiUser.userAnswers ?? [],
  };
}

export function mapApiUsersToReduxUsers(apiUsers: any[]): User[] {
  return apiUsers.map((u) => mapApiUserToReduxUser(u));
}

export function mapApiQuestionToReduxQuestion(apiQuestion: any): Question {
  var status: ConversationStatus = mapNumberToConversationStatus(apiQuestion.status);
  return {
    Id: apiQuestion.id ?? 0,
    Title: apiQuestion.title ?? "",
    Content: apiQuestion.content ?? "",
    CreatedAt: apiQuestion.createdAt ?? null,
    UpdatedAt: apiQuestion.updatedAt ?? null,
    Author: apiQuestion.author ?? null,
    Status: status,
    Answers: apiQuestion.answers ?? [],
  };
}

export function mapQuestionToUpdateQuestion(
  question: Question | publicQuestion
): UpdateQuestion {
  var status: number = mapConversationStatusToNumber(question.Status);
  return {
    title: question.Title,
    content: question.Content,
    status: status,
  };
}

export function mapPublicQuestionToUpdateQuestion(
  question: publicQuestion
): UpdateQuestion {
  var status: number = mapConversationStatusToNumber(question.Status);
  return {
    title: question.Title,
    content: question.Content,
    status: status,
  };
}

export function mapApiAnswerToReduxAnswer(apiAnswer: any): Answer {
  return {
    Id: apiAnswer.id ?? 0,
    Content: apiAnswer.content ?? "",
    CreatedAt: apiAnswer.createdAt ?? null,
    UpdatedAt: apiAnswer.updatedAt ?? null,
    Author: apiAnswer.author
      ? mapApiUserToReduxUser(apiAnswer.author)
      : mapApiUserToReduxUser({}),
    QuestionId: apiAnswer.questionId ?? 0,
    Question: apiAnswer.question
      ? mapApiQuestionToReduxQuestion(apiAnswer.question)
      : mapApiQuestionToReduxQuestion({}),
    Upvotes: apiAnswer.upvotes ?? 0,
    Downvotes: apiAnswer.downvotes ?? 0,
  };
}

function mapApiMiniUserToReduxMiniUser(apiUser: any): publicMiniUser {
  return {
    Id: apiUser.id ?? null,
    UserName: apiUser.userName ?? "",
    Email: apiUser.email ?? "",
  };
}

function mapApiPublicUserToReduxPublicUser(apiUser: any): publicUser {
  var accessStatus: ApprovalStatus = mapNumberToApprovalStatus(apiUser.accessRequestStatus);
  var adminStatus: ApprovalStatus = mapNumberToApprovalStatus(apiUser.dbAdminRequestStatus);
  return {
    Id: apiUser.id ?? 0,
    UserName: apiUser.userName ?? "",
    Email: apiUser.email ?? "",
    CreatedAt: apiUser.createdAt ?? null,
    Role: apiUser.role ?? 0,
    AdminRequestStatus: adminStatus,
    AccessRequestStatus: accessStatus,
  };
}

export function mapApiPublicAnswerToReduxPublicAnswer(
  apiAnswer: any
): publicAnswer {
  return {
    Id: apiAnswer.id ?? 0,
    Content: apiAnswer.content ?? "",
    CreatedAt: apiAnswer.createdAt ?? null,
    UpdatedAt: apiAnswer.updatedAt ?? null,
    AuthorId: apiAnswer.authorId ?? null,
    AnswerAuthor: apiAnswer.author
      ? mapApiMiniUserToReduxMiniUser(apiAnswer.author)
      : mapApiMiniUserToReduxMiniUser({}),
    QuestionId: apiAnswer.questionId ?? 0,
    Upvotes: apiAnswer.upvotes ?? 0,
    Downvotes: apiAnswer.downvotes ?? 0,
  };
}

export function mapApiQuestionByIdToReduxQuestion(
  apiQuestion: any
): publicQuestion {
  let status: ConversationStatus = mapNumberToConversationStatus(apiQuestion.status);

  return {
    Id: apiQuestion.id ?? 0,
    Title: apiQuestion.title ?? "",
    Content: apiQuestion.content ?? "",
    CreatedAt: apiQuestion.createdAt ?? null,
    UpdatedAt: apiQuestion.updatedAt ?? null,
    QuestionAuthor: apiQuestion.author
      ? mapApiPublicUserToReduxPublicUser(apiQuestion.author)
      : mapApiPublicUserToReduxPublicUser({}),
    Status: status,
    AnswerCount: apiQuestion.answersCount ?? 0,
    Answers: Array.isArray(apiQuestion.answers)
      ? apiQuestion.answers.map((a: any) =>
          mapApiPublicAnswerToReduxPublicAnswer(a)
        )
      : [],
  };
}

export function mapApiAllQuestionsToReduxQuestions(
  apiQuestions: any[]
): publicQuestion[] {
  return apiQuestions.map((q) => {
    let status: ConversationStatus = mapNumberToConversationStatus(q.status);
    return {
      Id: q.id ?? 0,
      Title: q.title ?? "",
      Content: q.content ?? "",
      CreatedAt: q.createdAt ?? null,
      UpdatedAt: q.updatedAt ?? null,
      QuestionAuthor: q.author
        ? mapApiPublicUserToReduxPublicUser(q.author)
        : mapApiPublicUserToReduxPublicUser({}),
      Status: status,
      AnswerCount: q.answersCount ?? 0,
      Answers: Array.isArray(q.answers)
        ? q.answers.map((a: any) => mapApiPublicAnswerToReduxPublicAnswer(a))
        : q.answers === undefined
        ? undefined
        : [],
    };
  });
}

export function mapAnswerToUpdateAnswer(answer: Answer): UpdateAnswer {
  return {
    content: answer.Content,
  };
}

export function getStatusText(status: any): string {
  switch (status) {
    case ApprovalStatusEnum.Pending:
      return "Pending";
    case ApprovalStatusEnum.Approved:
      return "Approved";
    case ApprovalStatusEnum.Revoked:
      return "Revoked";
    case ApprovalStatusEnum.None:
      return "None";
    case ApprovalStatusEnum.Rejected:
      return "Rejected";
    default:
      return "Unknown";
  }
}

export function mapPublicAnswerToUpdateAnswer(
  answer: publicAnswer
): UpdateAnswer {
  return {
    content: answer.Content,
  };
}

export function mapReduxUserToNewAdminTypedUser(user: any): NewAdminTypedUser {
  let accessStatus: number = 3;
  if (user.AccessRequestStatus === ApprovalStatusEnum.Pending) accessStatus = 0;
  else if (user.AccessRequestStatus === ApprovalStatusEnum.Approved) accessStatus = 1;
  else if (user.AccessRequestStatus === ApprovalStatusEnum.Revoked) accessStatus = 2;
  else if (user.AccessRequestStatus === ApprovalStatusEnum.Rejected) accessStatus = 4;

  let dbAdminRequestStatus: number = 3;
  if (user.AdminRequestStatus === ApprovalStatusEnum.Pending) dbAdminRequestStatus = 0;
  else if (user.AdminRequestStatus === ApprovalStatusEnum.Approved) dbAdminRequestStatus = 1;
  else if (user.AdminRequestStatus === ApprovalStatusEnum.Revoked) dbAdminRequestStatus = 2;
  else if (user.AdminRequestStatus === ApprovalStatusEnum.Rejected) dbAdminRequestStatus = 4;

  return {
    userName: user.UserName ?? "",
    email: user.Email ?? "",
    role: user.Role === UserRoleEnum.Admin ? 1 : 0,
    accessRequestStatus: accessStatus,
    dbAdminRequestStatus: dbAdminRequestStatus,
    password: user.Password ?? "",
  };
}

export function formatDate(dateString: string | null): string {
  if (!dateString) return "N/A";
  const date = new Date(dateString);
  return date.toLocaleDateString() + " " + date.toLocaleTimeString();
}

export function approvalStatusToNumber(status: ApprovalStatus): number {
  switch (status) {
    case ApprovalStatusEnum.Pending:
      return 0;
    case ApprovalStatusEnum.Approved:
      return 1;
    case ApprovalStatusEnum.Revoked:
      return 2;
    case ApprovalStatusEnum.None:
      return 3;
    case ApprovalStatusEnum.Rejected:
      return 4;
    default:
      return -1;
  }
}

export function getApprovalStatusLabel( status: ApprovalStatus | null | undefined): string {
  if (status === undefined || status === null) return "N/A";
  switch (status) {
    case ApprovalStatusEnum.Pending:
      return "Pending";
    case ApprovalStatusEnum.Approved:
      return "Approved";
    case ApprovalStatusEnum.Revoked:
      return "Revoked";
    case ApprovalStatusEnum.None:
      return "None";
    case ApprovalStatusEnum.Rejected:
      return "Rejected";
    default:
      return "None";
  }
}

export function mapConversationStatusToNumber(status: ConversationStatus | null): number {
  if (status === null) return -1;
  switch (status) {
    case ConversationStatusEnum.Active:
      return 0;
    case ConversationStatusEnum.Ended:
      return 1;
    default:
      return -1;
  }
}

export function mapNumberToUserRole(role: number | null): UserRole {
  if (role === null) return UserRoleEnum.Guest;
  switch (role) {
    case 0:
      return UserRoleEnum.User;
    case 1:
      return UserRoleEnum.Admin;
    default:
      return UserRoleEnum.Guest;
  }
}

export function mapNumberToApprovalStatus(status: number | null): ApprovalStatus {
  if (status === null) return ApprovalStatusEnum.None;
  switch (status) {
    case 0:
      return ApprovalStatusEnum.Pending;
    case 1:
      return ApprovalStatusEnum.Approved;
    case 2:
      return ApprovalStatusEnum.Revoked;
    case 3:
      return ApprovalStatusEnum.None;
    case 4:
      return ApprovalStatusEnum.Rejected;
    default:
      return ApprovalStatusEnum.None;
  }
}

export function mapNumberToConversationStatus(status: number | null): ConversationStatus {
  if (status === null) return ConversationStatusEnum.Active;
  switch (status) {
    case 0:
      return ConversationStatusEnum.Active;
    case 1:
      return ConversationStatusEnum.Ended;
    default:
      return ConversationStatusEnum.Active;
  }
}

// export function mapNewAdminTypedUserToUser(user: NewAdminTypedUser): User {
//   let accessStatus: ApprovalStatus = ApprovalStatusEnum.None;
//   if (user.accessRequestStatus === 1) accessStatus = ApprovalStatusEnum.Pending;
//   else if (user.accessRequestStatus === 2) accessStatus = ApprovalStatusEnum.Approved;
//   else if (user.accessRequestStatus === 3) accessStatus = ApprovalStatusEnum.Revoked;
//   else if (user.accessRequestStatus === 4) accessStatus = ApprovalStatusEnum.Rejected;

//   let dbAdminRequestStatus: ApprovalStatus = ApprovalStatusEnum.None;
//   if (user.dbAdminRequestStatus === 1) dbAdminRequestStatus = ApprovalStatusEnum.Pending;
//   else if (user.dbAdminRequestStatus === 2) dbAdminRequestStatus = ApprovalStatusEnum.Approved;
//   else if (user.dbAdminRequestStatus === 3) dbAdminRequestStatus = ApprovalStatusEnum.Revoked;
//   else if (user.dbAdminRequestStatus === 4) dbAdminRequestStatus = ApprovalStatusEnum.Rejected;

//   return {
//     Id: 0,
//     UserName: user.userName,
//     Email: user.email,
//     CreatedAt: user.createdAt ?? "",
//     Role: UserRoleEnum.User,
//     AccessRequestStatus: accessStatus,
//     AdminRequestStatus: dbAdminRequestStatus,
//     Password: user.password,
//   };
// }
