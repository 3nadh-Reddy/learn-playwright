import { useState } from "react";
import profile from "../../Assets/profile.jpg";
import type { PostQuestion, User } from "../../Types/types";
import { UserRoleEnum, ApprovalStatusEnum } from "../../Types/types";
import { usePostQuestionMutation } from "../../Store/Apis/QuestionApi";
import noAccess from "../../Assets/noAccess.jpg";
import "../../Styles/PostQuestion.css";

export default function PostQuestion({ user }: { user: User }) {
  const authorId = user?.Id || 0;
  const initialQuestion: PostQuestion = {
    title: "",
    content: "",
    authorId: authorId,
  };
  const [showPopup, setShowPopup] = useState(false);
  const [question, setQuestion] = useState<PostQuestion>(initialQuestion);
  const [postMyQuestion] = usePostQuestionMutation();
  const hasAccess = user?.AccessRequestStatus === ApprovalStatusEnum.Approved;
  const userRole = user?.Role;

  const handlePostQuestion = () => {
    if (!question.title.trim()) {
      alert("Title is required.");
      return;
    }
    if (!question.content.trim()) {
      alert("Content is required.");
      return;
    }
    try {
      postMyQuestion(question).unwrap();
      alert("Question posted successfully.");
      setShowPopup(false);
      setQuestion(initialQuestion);
    } catch (error: any) {
      if (error?.status === 401) {
        alert("You are not authorized. Please log in.");
      } else {
        alert(
          `Error posting question: ${
            error?.data?.message || error?.message || "Unknown error"
          }`
        );
        alert(`Error status: ${error.status}`);
      }
    }
  };

  return userRole === UserRoleEnum.Guest ? (
    <div className="post-question">
      <p>Please Login to post questions/view answers.</p>
      <img src={noAccess} alt="No Access" className="no-access-image" />
    </div>
  ) : hasAccess === false ? (
    <div className="post-question">
      <p>You do not have access to post questions/ answers. Please request access.</p>
      <img src={noAccess} alt="No Access" className="no-access-image" />
    </div>
  ) : (
    <div className="post-question">
      <div className="post-question-top">
        <div className="profile">
          <img src={profile} alt="Profile" className="post-profile" />
        </div>
        <div
          className="question-input"
          onClick={() => setShowPopup(true)}
          style={{ cursor: "pointer" }}
        >
          <div className="input-placeholder">
            What do you want to ask or share?
          </div>
        </div>
        {showPopup && (
          <div className="popup-overlay">
            <div className="popup-content">
              <h2>Post Your Question</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                   handlePostQuestion();
                }}
              >
                <textarea
                  value={question.title}
                  onChange={(e) =>
                    setQuestion({ ...question, title: e.target.value })
                  }
                  className="popup-textarea"
                  placeholder="Title"
                  required
                />
                <textarea
                  value={question.content}
                  onChange={(e) =>
                    setQuestion({ ...question, content: e.target.value })
                  }
                  placeholder="Have a question? Ask away!"
                  className="popup-textarea"
                  required
                />
                <div className="post-question-options">
                  <button type="submit" className="popup-post-btn">
                    Post
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowPopup(false)}
                    className="popup-cancel-btn"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
      <div className="post-question-bottom">
        <div className="post-addons">Image</div>
        <div className="post-addons">Video</div>
        <div className="post-addons">Audio</div>
      </div>
    </div>
  );
}