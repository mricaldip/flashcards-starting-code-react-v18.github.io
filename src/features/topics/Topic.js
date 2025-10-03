// src/features/topics/Topic.js

import React from "react";
import { Link, useParams } from "react-router-dom";
import ROUTES from "../../app/routes";
import { useSelector } from "react-redux"; // Import useSelector
import { selectTopics } from "./topicsSlice";
import { selectQuizzes } from "../quizzes/quizzesSlice"; // Import selectQuizzes

export default function Topic() {
  const topics = useSelector(selectTopics);
  const quizzes = useSelector(selectQuizzes); // Use the selector
  let { topicId } = useParams();
  const topic = topics[topicId];

  if (!topic) {
    return <Link to={ROUTES.topicsRoute()}>View All Topics</Link>
  }

  const quizzesForTopic = topic.quizIds.map((quizId) => quizzes[quizId]);

  return (
    <section>
      <img src={topic.icon} alt="" className="topic-icon" />
      <h1>Topic: {topic.name}</h1>
      <ul className="quizzes-list">
        {quizzesForTopic.map((quiz) => (
          <li className="quiz" key={quiz.id}>
            <Link to={ROUTES.quizRoute(quiz.id)}>{quiz.name}</Link>
          </li>
        ))}
      </ul>
      <Link
        to={ROUTES.newQuizRoute()}
        className="button create-new-quiz-button"
      >
        Create a New Quiz
      </Link>
    </section>
  );
}
