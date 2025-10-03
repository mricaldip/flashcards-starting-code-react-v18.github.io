// src/features/cards/Card.js

import React, { useState } from "react";
import { useSelector } from "react-redux"; // Import useSelector
import { selectCardById } from "./cardsSlice"; // Import the selector

export default function Card({ id }) {
  const [flipped, setFlipped] = useState(false);
  const card = useSelector(selectCardById(id)); // Use the selector to get card by ID

  return (
    <li onClick={(e) => setFlipped(!flipped)} className="card">
      {/* If card is not found, render a message instead of accessing properties */}
      {card ? (
        <div className="card-container">
          {flipped ? card.back : card.front}
        </div>
      ) : (
        <p>Card not found.</p>
      )}
    </li>
  );
}
