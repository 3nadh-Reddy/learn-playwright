import QuestionWithAnswer from "./QuestionWithAnswerCard";
import { useGetAllAnswersWithQuestionAndAuthorByUserIdQuery } from "../Store/Apis/AnswerApi";
import type { Answer } from "../Types/types";
import { mapApiAnswerToReduxAnswer } from "../../Utils/Utils";
import noAnswersImage from "../Assets/noAnswers.jpg";

export default function MyAnswers({userId}: {userId?: number}) {
  const { data: answers } = useGetAllAnswersWithQuestionAndAuthorByUserIdQuery((userId ?? 0).toString());
  const mappedAnswers: Answer[] = (answers?.map(mapApiAnswerToReduxAnswer) as Answer[]) || [];

  return (
    <div className="my-answers-container">
      {mappedAnswers.length === 0 && (  
        <div className="no-questions-message">
          <p>No answers found. Start by posting a new answer!</p>
          <img src={noAnswersImage} alt="No Answers" className="no-questions-image" />
        </div>
      )}
      {mappedAnswers.map((answer: Answer) => (
        <QuestionWithAnswer key={answer.Id} answer={answer} />
      ))}
    </div>
  );
}