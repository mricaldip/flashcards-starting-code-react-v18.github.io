// src/features/quizzes/Quizzes.js

import React from "react";
import { Link } from "react-router-dom";
import ROUTES from "../../app/routes";
import { useSelector } from "react-redux"; // Import useSelector
import { selectQuizzes } from "./quizzesSlice"; // Import selectQuizzes

export default function Quizzes() {
  const quizzes = useSelector(selectQuizzes); // Use the selector

  return (
    <section className="center">
      <h1>Quizzes</h1>
      <ul className="cards-list">
        {Object.values(quizzes).map((quiz) => (
          <Link key={quiz.id} to={ROUTES.quizRoute(quiz.id)}>
            <li className="card">{quiz.name}</li>
          </Link>
        ))}
      </ul>
      <Link to={ROUTES.newQuizRoute()} className="button primary">
        Create New Quiz
      </Link>
    </section>
  );
}
