import { useState } from "react";
import { useGetAllQuestionsQuery } from "../Store/Apis/QuestionApi";
import { mapApiAllQuestionsToReduxQuestions } from "../../Utils/Utils";
import { type User, type publicQuestion, UserRoleEnum } from "../Types/types";
import HomeQuestionCard from "./HomeQuestionCard";
import noQuestionsImage from "../Assets/noQuestion.webp";
import SearchBar from "./SearchBar";
import "../Styles/HomeQuestion.css";

export default function HomeQuestionsDisplay({ user }: { user: User }) {
    const { data: questions } = useGetAllQuestionsQuery();
    const [searchTerm, setSearchTerm] = useState<string>("");
    const mappedQuestions: publicQuestion[] = mapApiAllQuestionsToReduxQuestions(questions ?? []) ?? [];
    const filteredQuestions = mappedQuestions.filter((question) =>
        question.Content.toLowerCase().includes(searchTerm.toLowerCase()) || question.Title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const handleSeeAnswer = (question: publicQuestion) => {
        if (user.Role === UserRoleEnum.Guest) {
            alert("You need to be logged in to view answers.");
            return;
          }
          window.open(`/question/${question.Id}`, "_blank");
    }

    return (
        <div className="home-questions-display">
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} usedFor="question" />
            {filteredQuestions && filteredQuestions.length > 0 ? (
                filteredQuestions.map((question: publicQuestion) => (
                    <HomeQuestionCard key={question.Id} question={question} handleSubmit={handleSeeAnswer}/>
                ))
            ) : (
                <div className="no-questions-message">
                    <p>No Questions Found</p>
                    <img src={noQuestionsImage} alt="No Questions" className="no-questions-image" />
                </div>
            )}
        </div>
    );
}