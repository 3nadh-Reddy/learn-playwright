import { useState } from "react";
import type { QuestionCardProps, Question, publicQuestion, Answer, publicAnswer } from "../Types/types";
import editIcon from "../Assets/edit.png";
import deleteIcon from "../Assets/delete.png";
import { useUpdateQuestionMutation, useDeleteQuestionMutation } from "../Store/Apis/QuestionApi";
import { mapQuestionToUpdateQuestion } from "../../Utils/Utils";
import EditCard from "./Reusable/EditCard";

export default function QuestionCard({ question, canEditOrDelete }: QuestionCardProps) {
  const [editingQuestion, setEditingQuestion] = useState<Question | publicQuestion | Answer | publicAnswer | null>(null);
  const [updateQuestion] = useUpdateQuestionMutation();
  const [deleteQuestion] = useDeleteQuestionMutation();

  const handleUpdateQuestion = (currentQuestion: Question | publicQuestion) => {
    alert("Updating Question!");
    updateQuestion({
      questionId: currentQuestion.Id,
      question: mapQuestionToUpdateQuestion(currentQuestion),
    });
    setEditingQuestion(null);
  };

  const handleDeleteQuestion = (questionId: number) => {
    alert("Question deleted successfully.");
    deleteQuestion(questionId);
  };

  return (
    <>
      <div key={question.Id} className="question-item">
        <div className="question-item-content">
          <h3>{question.Content}</h3>
          <p>{question.Title}</p>
        </div>
        <div className="question-item-action">
          <span>Status: {question.Status}</span>
          <span>
            Created At: {new Date(question.CreatedAt).toLocaleDateString()}
          </span>
          <span>
            Updated At: {new Date(question.UpdatedAt).toLocaleDateString()}
          </span>
          {canEditOrDelete && (
            <>
              <span
                className="questioncard-icons"
                onClick={() => setEditingQuestion(question)}
              >
                <img src={editIcon} alt="edit" />
              </span>
              {editingQuestion && editingQuestion.Id === question.Id && (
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
                  handleSubmit={(
                    state: Answer | publicAnswer | Question | publicQuestion | null
                  ) => {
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
              <span
                className="questioncard-icons"
                onClick={() => handleDeleteQuestion(question.Id)}
              >
                <img src={deleteIcon} alt="delete" />
              </span>
            </>
          )}
        </div>
      </div>
    </>
  );
}