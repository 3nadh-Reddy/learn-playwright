import { useState } from "react";
import { useParams } from "react-router-dom";
import { useGetQuestionAlongWithAnswersAndAuthorsByQuestionIdQuery } from "../Store/Apis/QuestionApi";
import { mapApiQuestionByIdToReduxQuestion, mapConversationStatusToNumber } from "../../Utils/Utils";
import Navbar from "./Reusable/Navbar";
import { UserRoutes, AdminRoutes } from "../Routes/Routes";
import PublicQuestionCard from "./PublicQuestionCard";
import { type Question, type publicAnswer, type publicQuestion, type PostAnswer, type UpdateQuestion,
  ConversationStatusEnum, ApprovalStatusEnum, UserRoleEnum } from "../Types/types";
import { useAddNewAnswerMutation } from "../Store/Apis/AnswerApi";
import { useUpdateQuestionMutation } from "../Store/Apis/QuestionApi";
import { useSelector } from "react-redux";
import PublicAnswerCard from "./PublicAnswerCard";
import "../Styles/PublicQuestion.css";

export default function PublicQuestion() {
  const questionIdParam = useParams().id;
  const [addingAnswer, setAddingAnswer] = useState(false);
  const [newAnswer, setNewAnswer] = useState("");
  const [curQuestionStatus, setCurQuestionStatus] = useState<Question | publicQuestion | null>(null);
  const userId = useSelector((state: any) => state.user.Id);
  const userRole = useSelector((state: any) => state.user.Role);
  const userRequestStatus = useSelector((state: any) => state.user.AccessRequestStatus);
  const canEditOrDelete = useSelector((state: any) => state.user.Role === "Admin");
  const [addNewAnswer] = useAddNewAnswerMutation();
  const [updateQuestion] = useUpdateQuestionMutation();
  const questionId = questionIdParam ? Number(questionIdParam) : undefined;

  const { data: questionData } = useGetQuestionAlongWithAnswersAndAuthorsByQuestionIdQuery(questionId !== undefined ? questionId : 0);
  const mappedQuestion: publicQuestion | null = questionData ? mapApiQuestionByIdToReduxQuestion(questionData) : null;
  const routes = useSelector((state: any) => state.user.Role === "Admin" ? AdminRoutes : UserRoutes);

  const handleAddAnswer = () => {
    if (!userId) {
      alert("You must be logged in to submit an answer.");
      return;
    }
    if (newAnswer.trim() === "") {
      alert("Answer cannot be empty.");
      return;
    }
    alert("Submitting answer: " + newAnswer);
    const answerData: PostAnswer = {
      content: newAnswer,
      authorId: userId!,
      questionId: questionId!,
    };
    addNewAnswer({ answer: answerData });
    setNewAnswer("");
    setAddingAnswer(false);
  };
  // Set curQuestionStatus based on mappedQuestion and its Status
  useState(() => {
    if (mappedQuestion) {
      if (mappedQuestion.Status === ConversationStatusEnum.Active || mappedQuestion.Status === ConversationStatusEnum.Ended) {
        setCurQuestionStatus(mappedQuestion);
      } 
      else setCurQuestionStatus(null);
    }
  });

  const renderQuestionStatusOption = () => {
    if (mappedQuestion?.Status === ConversationStatusEnum.Active) {
      return (
        <>
          <p>End Question</p>
        </>
      );
    }
    else if (mappedQuestion?.Status === ConversationStatusEnum.Ended) {
      return (
        <>
          <p>ReOpen Question</p>
        </>
      );
    }
    return null;
  }; 

  const handleUpdateStatus = () => {
    if (mappedQuestion?.Status === ConversationStatusEnum.Active) {
      const updatedQuestion: UpdateQuestion = {
        title: mappedQuestion.Title,
        content: mappedQuestion.Content,
        status: mapConversationStatusToNumber(curQuestionStatus ? curQuestionStatus.Status : ConversationStatusEnum.Ended),
      };
      updateQuestion({ questionId: mappedQuestion.Id, question: updatedQuestion });
    } else if (mappedQuestion?.Status === ConversationStatusEnum.Ended) {
      const updatedQuestion: UpdateQuestion = {
        title: mappedQuestion.Title,
        content: mappedQuestion.Content,
        status: mapConversationStatusToNumber(curQuestionStatus ? curQuestionStatus.Status : ConversationStatusEnum.Active),
      };
      updateQuestion({ questionId: mappedQuestion.Id, question: updatedQuestion });
    }
  };
  
  return (
    <>
      <Navbar routes={routes} />
      <div className="public-question-container">
        <div
          className="answer-here"
          style={
            mappedQuestion?.Status === ConversationStatusEnum.Ended ||
            userRequestStatus === ApprovalStatusEnum.None ||
            userRequestStatus === ApprovalStatusEnum.Pending ||
            mappedQuestion?.Title === ""
              ? { display: "none" }
              : { display: "block" }
          }
        >
          <button
            onClick={() => {
              setAddingAnswer(true);
            }}
          >
            Add Answer
          </button>
          <button className="admin-question-status" onClick={handleUpdateStatus} style={{display: userRole === UserRoleEnum.Admin ? 'block' : 'none'}}>{renderQuestionStatusOption()}</button>
        </div>
        {addingAnswer && (
          <div className="add-answer-form">
            <textarea
              value={newAnswer}
              onChange={(e) => setNewAnswer(e.target.value)}
              placeholder="Type your answer here..."
            />
            <button onClick={handleAddAnswer}>Submit Answer</button>
            <button
              onClick={() => {
                setAddingAnswer(false);
                setNewAnswer("");
              }}
            >
              Cancel
            </button>
          </div>
        )}
        <PublicQuestionCard
          question={mappedQuestion!}
          canEditOrDelete={canEditOrDelete}
        />
        <div className="answers-section">
          <h2>Answers</h2>
          {mappedQuestion?.Answers && mappedQuestion.AnswerCount > 0 ? (
            mappedQuestion.Answers.map((answer: publicAnswer) => (
              <PublicAnswerCard key={answer.Id} answer={answer} canEditOrDelete={canEditOrDelete} />
            ))
          ) : (
            <p>No answers available.</p>
          )}
        </div>
      </div>
    </>
  );
}
