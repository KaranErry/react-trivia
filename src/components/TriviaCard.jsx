import { useState } from 'react';
import './TriviaCard.css';

/**
 * TriviaCard Component
 *
 * Displays individual trivia questions with toggle functionality for answers
 *
 * Props:
 * @param {Object} question - Question object containing: { question, answer, category }
 */
function TriviaCard({ question }) {
  const [showAnswer, setShowAnswer] = useState(false);

  // Handle the toggle of answer visibility
  const toggleAnswer = () => {
    setShowAnswer(!showAnswer);
  };

  // Handle case where question prop is not provided
  if (!question) {
    return (
      <div className="trivia-card error">
        <p>No question data provided</p>
      </div>
    );
  }

  const { question: questionText, answer, category } = question;

  return (
    <div className="trivia-card">
      {/* Category Badge */}
      <div className="trivia-card__category">
        {category}
      </div>

      {/* Question Text */}
      <div className="trivia-card__question">
        {questionText}
      </div>

      {/* Answer Section */}
      {showAnswer && (
        <div className="trivia-card__answer">
          <strong>Answer:</strong> {answer}
        </div>
      )}

      {/* Toggle Button */}
      <button
        className="trivia-card__button"
        onClick={toggleAnswer}
        type="button"
        aria-expanded={showAnswer}
        aria-label={showAnswer ? "Hide answer" : "Show answer"}
      >
        {showAnswer ? "Hide Answer" : "Show Answer"}
      </button>
    </div>
  );
}

export default TriviaCard;