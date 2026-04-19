import { useState } from "react";
import { useSelector } from "react-redux";
import MyQuestions from "./MyQuestions";
import MyAnswers from "./MyAnswers";
import donkey from "../Assets/loginplz.webp";
import MyRequests from "./MyRequests";
import type { User, UserOptions } from "../Types/types";
import "../Styles/Me.css";

export default function Me() {
  const user: User = useSelector((state: any) => state.user);
  const userId = useSelector((state: any) => state.user.Id);
  const [selectedOption, setSelectedOption] = useState<UserOptions>("questions");

  const renderContent = () => {
    if (!userId) {
      return (
        <p className="me-login-prompt">
          Please log in to view your content.
          <img src={donkey} alt="Please log in" className="me-login-image" />
        </p>
      );
    }
    switch (selectedOption) {
      case "questions":
        return <MyQuestions userId={userId} />;
      case "answers":
        return <MyAnswers userId={userId} />;
      case "requests":
        return <MyRequests user={user} />;
      default:
        return null;
    }
  };

  return (
    <div className="me-container">
      <div className="me-nav">
        <div className={`me-nav-option${selectedOption === "questions" ? " active" : ""}`}
          onClick={() => setSelectedOption("questions")}>
          My Questions
        </div>
        <div className={`me-nav-option${selectedOption === "answers" ? " active" : ""}`}
          onClick={() => setSelectedOption("answers")}>
          My Answers
        </div>
        <div
          className={`me-nav-option${selectedOption === "requests" ? " active" : ""}`}
          onClick={() => setSelectedOption("requests")}
        >
          My Requests
        </div>
      </div>
      <div className="me-content">{renderContent()}</div>
    </div>
  );
}