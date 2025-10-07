import { useState } from 'react';
import TriviaCard from './TriviaCard';
import triviaQuestions from '../data/questions.js';
import './TriviaGame.css';

/**
 * TriviaGame Component
 *
 * Orchestrates the trivia game flow with question navigation
 *
 * Features:
 * - Navigates through trivia questions
 * - Manages current question index state
 * - Handles Previous/Next button states
 * - Passes current question to TriviaCard component
 */
function TriviaGame() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);

  // Get the current question object
  const currentQuestion = triviaQuestions[currentQuestionIndex];

  // Calculate if we're at the first or last question
  const isFirstQuestion = currentQuestionIndex === 0;
  const isLastQuestion = currentQuestionIndex === triviaQuestions.length - 1;

  // Handle navigating to the previous question
  const goToPreviousQuestion = () => {
    if (!isFirstQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  // Handle navigating to the next question
  const goToNextQuestion = () => {
    if (!isLastQuestion) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    }
  };

  return (
    <div className="trivia-game">
      {/* Game Header */}
      <div className="trivia-game__header">
        <h1>Trivia Challenge</h1>
        <div className="trivia-game__progress">
          Question {currentQuestionIndex + 1} of {triviaQuestions.length}
        </div>
      </div>

      {/* Current Question Display */}
      <div className="trivia-game__content">
        <TriviaCard key={currentQuestionIndex} question={currentQuestion} />
      </div>

      {/* Navigation Controls */}
      <div className="trivia-game__navigation">
        <button
          className="trivia-game__nav-button trivia-game__nav-button--previous"
          onClick={goToPreviousQuestion}
          disabled={isFirstQuestion}
          type="button"
          aria-label="Go to previous question"
        >
          Previous Question
        </button>

        <button
          className="trivia-game__nav-button trivia-game__nav-button--next"
          onClick={goToNextQuestion}
          disabled={isLastQuestion}
          type="button"
          aria-label="Go to next question"
        >
          Next Question
        </button>
      </div>

      {/* Game Status */}
      <div className="trivia-game__status">
        {isFirstQuestion && (
          <p className="trivia-game__hint">This is the first question. Use "Next Question" to continue.</p>
        )}
        {isLastQuestion && (
          <p className="trivia-game__hint">This is the last question. Use "Previous Question" to go back.</p>
        )}
      </div>
    </div>
  );
}

export default TriviaGame;