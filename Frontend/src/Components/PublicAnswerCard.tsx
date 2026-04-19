import { useState } from "react";
import { type publicAnswer, type Answer, type PublicAnswerCardProps } from "../Types/types";
import { useUpdateAnswerMutation, useDeleteAnswerMutation } from "../Store/Apis/AnswerApi";
import { mapPublicAnswerToUpdateAnswer } from "../../Utils/Utils";
import EditCard from "./Reusable/EditCard";

export default function PublicAnswerCard({answer, canEditOrDelete}: PublicAnswerCardProps) {
  const [editingAnswer, setEditingAnswer] = useState<publicAnswer | Answer | null>(null);
  const [deleteAnswer] = useDeleteAnswerMutation();
  const [updateAnswer] = useUpdateAnswerMutation();

  const handleDeleteAnswer = (answerId: number) => {
    alert("Answer deleted successfully.");
    deleteAnswer(answerId);
  };

  const handleUpdateAnswer = (currentAnswer: publicAnswer | Answer) => {
    alert("Updating Answer!");
    if ("AuthorId" in currentAnswer && "AnswerAuthor" in currentAnswer) {
      updateAnswer({
        answerId: currentAnswer.Id,
        answer: mapPublicAnswerToUpdateAnswer(currentAnswer),
      });
    } else {
      alert("Error: Cannot update answer. Invalid answer type.");
    }
    setEditingAnswer(null);
  };

  return (
    <div key={answer.Id} className="answer-card">
      <p>{answer.Content}</p>
      <div className="answer-meta">
        <span>
          Answered by:{" "}
          <strong>
            {answer.AnswerAuthor ? answer.AnswerAuthor.UserName : "Unknown"}
          </strong>
        </span>
        <span>
          Posted on:{" "}
          <strong>{new Date(answer.CreatedAt).toLocaleDateString()}</strong>
        </span>
        <span>
          Updated on:{" "}
          <strong>{new Date(answer.UpdatedAt).toLocaleDateString()}</strong>
        </span>
        {canEditOrDelete && (
          <div className="admin-options">
            <button
              className="edit-button"
              onClick={() => setEditingAnswer(answer)}
            >
              Edit
            </button>
            <button
              className="delete-button"
              onClick={() => handleDeleteAnswer(answer.Id)}
            >
              Delete
            </button>
            {editingAnswer && (
              // <EditAnswerCard editingAnswer={editingAnswer} setEditingAnswer={setEditingAnswer} handleUpdateAnswer={handleUpdateAnswer} />
              <EditCard
                curState={editingAnswer}
                setCurState={(state) => {
                  if (
                    state === null ||
                    ("Content" in state && ("Id" in state || "QuestionId" in state))
                  ) {
                    setEditingAnswer(state as Answer | publicAnswer | null);
                  }
                }}
                handleSubmit={(state) => {
                  if (state && "Content" in state) {
                    handleUpdateAnswer(state as Answer | publicAnswer);
                  }
                }}
                isQuestion={false}
              />
            )}
          </div>
        )}
      </div>
    </div>
  );
}