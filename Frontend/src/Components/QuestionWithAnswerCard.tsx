import { useState } from "react";
import type { Answer, publicAnswer, Question, publicQuestion } from "../Types/types";
import update from "../Assets/edit.png";
import deleteIcon from "../Assets/delete.png";
import { useUpdateAnswerMutation, useDeleteAnswerMutation } from "../Store/Apis/AnswerApi";
import { mapAnswerToUpdateAnswer } from "../../Utils/Utils";
import "../Styles/QuestionWithAnswer.css";
import EditCard from "./Reusable/EditCard";

export default function QuestionWithAnswer({ answer }: { answer: Answer }) {
  const [editingAnswer, setEditingAnswer] = useState<Answer | publicAnswer | null>(null);
  const [deleteAnswer] = useDeleteAnswerMutation();
  const [updateAnswer] = useUpdateAnswerMutation();

  const handleDeleteAnswer = (answerId: number) => {
    alert("Answer deleted successfully.");
    deleteAnswer(answerId);
  };

  const handleUpdateAnswer = (currentAnswer: Answer | publicAnswer) => {
    alert("Updating Answer!");
    if ("Author" in currentAnswer && "Question" in currentAnswer) {
      updateAnswer({
        answerId: currentAnswer.Id,
        answer: mapAnswerToUpdateAnswer(currentAnswer),
      });
    } else {
      alert("Cannot update: insufficient answer data.");
    }
    setEditingAnswer(null);
  };

  return (
    <div className="question-with-answer-container">
      <div key={answer.Question.Id} className="question-item">
        <div className="question-item-content">
          <div className="question-item-content-main">
            <h3>{answer.Question.Title}</h3>
            <p>{answer.Question.Content}</p>
          </div>
          <div className="question-item-content-details">
            <span>Asked by: {answer.Author?.UserName || "Unknown"}</span>
            <span>Email: {answer.Author?.Email || "Unknown"}</span>
          </div>
        </div>
        <div className="question-item-action">
          <span>Status: {answer.Question.Status}</span>
          <span>
            Created At:{" "}
            {new Date(answer.Question.CreatedAt).toLocaleDateString()}
          </span>
          <span>
            Updated At:{" "}
            {new Date(answer.Question.UpdatedAt).toLocaleDateString()}
          </span>
        </div>
      </div>
      <div className="answer-section">
        <h3>Your Answer</h3>
        <p>{answer.Content}</p>
        <div className="answer-item-action">
          <span>
            Created At: {new Date(answer.CreatedAt).toLocaleDateString()}
          </span>
          <span>
            Updated At: {new Date(answer.UpdatedAt).toLocaleDateString()}
          </span>
        </div>
        <div className="answer-item-footer">
          <button onClick={() => setEditingAnswer(answer)}>
            <img src={update} alt="Update" className="action-icon" />
          </button>
          {editingAnswer && (
            // <EditAnswerCard
            //   editingAnswer={editingAnswer}
            //   setEditingAnswer={setEditingAnswer}
            //   handleUpdateAnswer={handleUpdateAnswer}
            // />
            <EditCard
              curState={editingAnswer}
              setCurState={(state) => {
                if (state === null || "Content" in state) {
                  setEditingAnswer(state as Answer | publicAnswer | null);
                }
              }}
              handleSubmit={(state: publicQuestion | Question | Answer | publicAnswer | null) => {
                if (state && "Content" in state) {
                  handleUpdateAnswer(state as Answer | publicAnswer);
                }
              }}
              isQuestion={false}
            />
          )}
          <button onClick={() => handleDeleteAnswer(answer.Id)}>
            <img src={deleteIcon} alt="Delete" className="action-icon" />
          </button>
        </div>
      </div>
    </div>
  );
}