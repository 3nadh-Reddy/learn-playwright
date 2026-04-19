import { useGetAllQuestionsByUserIdQuery } from "../Store/Apis/QuestionApi";
import { mapApiQuestionToReduxQuestion } from "../../Utils/Utils";
import QuestionCard from "./QuestionCard";
import PostQuestion from "./Reusable/PostQuestion";
import noQuestionsImage from "../Assets/noQuestions.jpg";
import { useSelector } from "react-redux";
import type { User } from "../Types/types";
import "../Styles/MyQuestions.css";

export default function MyQuestions({userId}: {userId?: number}) {
  const user: User = useSelector((state: any) => state.user);
  const { data: questions } = useGetAllQuestionsByUserIdQuery(userId ?? 0);
  const mappedQuestions = questions?.map(mapApiQuestionToReduxQuestion) || [];
  
  return (
    <div className="my-questions">
        {mappedQuestions && mappedQuestions.length > 0 ? (
          mappedQuestions.map((question) => (
            <div className="my-questions-container">
              <QuestionCard key={question.Id} question={question} canEditOrDelete={true} />
              {/* <HomeQuestionCard key={question.Id} question={question} user={user} /> */}
            </div>
          ))
        ) : (
          <div className="no-questions-message">
            <p>No questions found. Start by posting a new question!</p>
            <img src={noQuestionsImage} alt="No Questions" className="no-questions-image" />
          </div>
        )}
      <div className="my-questions-post-question">
        <PostQuestion user={user} />
      </div>
    </div>
  );
}