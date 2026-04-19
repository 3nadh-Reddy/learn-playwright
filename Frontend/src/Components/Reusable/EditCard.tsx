import type { EditCardProps, Question, publicQuestion } from "../../Types/types";

export default function EditCard({curState, setCurState, handleSubmit, isQuestion}: EditCardProps) {
    return (
        <div className={isQuestion ? "popup-overlay" : "edit-popup"}>
            <div className={isQuestion ? "popup-content" : undefined}>
            <h3>{isQuestion ? "Post Your Question" : "Edit Answer"}</h3>
            <form
                onSubmit={(e) => {
                e.preventDefault();
                handleSubmit(curState);
                }}
            >
                {isQuestion && (
                <textarea
                    value={isQuestion && curState ? (curState as Question | publicQuestion).Title : ""}
                    onChange={(e) =>
                    curState && setCurState({ ...curState, Title: e.target.value })
                    }
                    className="popup-textarea"
                    placeholder="Title"
                    required
                />
                )}
                <textarea
                value={curState ? curState.Content : ""}
                onChange={(e) =>
                    curState &&
                    setCurState({
                        ...curState,
                        Content: e.target.value,
                    })
                }
                placeholder={
                    isQuestion
                    ? "Have a question? Ask away!"
                    : "Edit your answer"
                }
                className="popup-textarea"
                required
                />
                <div className={isQuestion ? "post-question-options" : "edit-popup-actions"}>
                <button type="submit" className={isQuestion ? "popup-post-btn" : undefined}>
                    {isQuestion ? "Post" : "Save"}
                </button>
                <button
                    type="button"
                    onClick={() => setCurState(null)}
                    className={isQuestion ? "popup-cancel-btn" : undefined}
                >
                    Cancel
                </button>
                </div>
            </form>
            </div>
        </div>
    );
}