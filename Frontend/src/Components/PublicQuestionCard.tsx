import { useState } from "react";
import {
  useUpdateQuestionMutation,
  useDeleteQuestionMutation,
} from "../Store/Apis/QuestionApi";
import { type publicQuestion, type PublicQuestionCardProps, type Question, type Answer, type publicAnswer, ConversationStatusEnum } from "../Types/types";
import { mapPublicQuestionToUpdateQuestion } from "../../Utils/Utils";
import { useNavigate } from "react-router-dom";
import { useSelector } from "react-redux";
import EditCard from "./Reusable/EditCard";
import "../Styles/PublicQuestionCard.css";

export default function PublicQuestionCard({ question, canEditOrDelete }: PublicQuestionCardProps) {
  if (!question) {
    return <div className="question-item">No question data available.</div>;
  }
  const userRole = useSelector((state: any) => state.user.Role);
  const [updateQuestion] = useUpdateQuestionMutation();
  const [deleteQuestion] = useDeleteQuestionMutation();
  const [editingQuestion, setEditingQuestion] = useState<publicQuestion | Question | Answer | publicAnswer | null>(null);
  const navigate = useNavigate();

  const handleUpdateQuestion = (currentQuestion: publicQuestion | Question) => {
    alert("Updating Question!");
    if (
      "QuestionAuthor" in currentQuestion &&
      "AnswerCount" in currentQuestion
    ) {
      updateQuestion({
        questionId: currentQuestion.Id,
        question: mapPublicQuestionToUpdateQuestion(currentQuestion),
      });
    } else {
      alert("Cannot update: question type is invalid.");
    }
    setEditingQuestion(null);
  };

  const handleDeleteQuestion = (questionId: number) => {
    alert("Deleting..");
    deleteQuestion(questionId);
    navigate(`/${userRole}/Home`);
  };

  return (
    <div key={question.Id} className="question-item">
      <div className="question-item-content">
        <h3>{question.Content}</h3>
        <p>{question.Title}</p>
      </div>
      <div className="question-item-action">
        <span className={`question-status ${question.Status === ConversationStatusEnum.Active ? "active-status" : "ended-status"}`}>Status: {question.Status}</span>
        <span>
          Created At: {new Date(question.CreatedAt).toLocaleDateString()}
        </span>
        <span>
          Updated At: {new Date(question.UpdatedAt).toLocaleDateString()}
        </span>
        <span>Answers: {question.AnswerCount}</span>
        <span>Asked by: {question.QuestionAuthor?.UserName || "Unknown"}</span>
        {canEditOrDelete && (
          <div className="admin-options">
            <button
              className="edit-button"
              onClick={() => setEditingQuestion(question)}
            >
              Edit
            </button>
            <button
              className="delete-button"
              onClick={() => handleDeleteQuestion(question.Id)}
            >
              Delete
            </button>
            {editingQuestion && (
              // <EditQuestionCard
              //   editingQuestion={editingQuestion}
              //   setEditingQuestion={setEditingQuestion}
              //   handleUpdateQuestion={handleUpdateQuestion}
              // />
              <EditCard
                curState={editingQuestion}
                setCurState={
                  setEditingQuestion as React.Dispatch<
                    React.SetStateAction<Question | publicQuestion | Answer | publicAnswer | null>
                  >
                }
                handleSubmit={(state) => {
                  if (
                    state &&
                    (("Title" in state && "Content" in state) ||
                      ("Title" in state &&
                        "Content" in state &&
                        "QuestionAuthor" in state))
                  ) {
                    handleUpdateQuestion(state as Question | publicQuestion);
                  }
                }}
                isQuestion={true}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}
