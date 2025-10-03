// src/features/quizzes/Quiz.js

import React from "react";
import { useSelector } from "react-redux"; // Import useSelector
import { useParams, Link } from "react-router-dom";
import Card from "../cards/Card";
import ROUTES from "../../app/routes";
import { selectQuizzes } from "./quizzesSlice"; // Import selectQuizzes

export default function Quiz() {
  const quizzes = useSelector(selectQuizzes); // Use the selector
  let { quizId } = useParams();
  const quiz = quizzes[quizId];

  if (!quiz) {
    return <Link to={ROUTES.quizzesRoute()}>View All Quizzes</Link>
  }

  return (
    <section>
      <h1>{quiz.name}</h1>

      <ul className="cards-list">
        {quiz.cardIds.map((id) => (
          <Card id={id} key={id} />
        ))}
      </ul>
    </section>
  );
}
