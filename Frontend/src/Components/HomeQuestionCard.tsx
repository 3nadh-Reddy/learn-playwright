import { type publicQuestion, ConversationStatusEnum } from "../Types/types";
export default function HomeQuestionCard({question, handleSubmit}: {question: publicQuestion, handleSubmit: (question: publicQuestion) => void}) {
  return (
    <div key={question.Id} className="question-card">
      <h3 className="question-content">{question.Content}</h3>
      <p className="question-title">{question.Title}</p>
      <div className="question-meta">
        <span>
          Asked by:{" "}
          <strong>
            {question.QuestionAuthor
              ? question.QuestionAuthor.UserName
              : "Unknown"}
          </strong>
        </span>
        <span>
          Posted on:{" "}
          <strong>{new Date(question.CreatedAt).toLocaleDateString()}</strong>
        </span>
        <span>
          Updated on:{" "}
          <strong>{new Date(question.UpdatedAt).toLocaleDateString()}</strong>
        </span>
        <span
          className={
            "status " +
            (question.Status === ConversationStatusEnum.Active
              ? "status-active"
              : "status-ended")
          }
        >
          Status: <strong>{question.Status}</strong>
        </span>
      </div>
      <div
        className="question-action"
        onClick={() => {handleSubmit(question)}}
      >
        <div className="show-answers-btn">{question.AnswerCount} Answers</div>
      </div>
    </div>
  );
}
