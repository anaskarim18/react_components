import React from "react";
import "./Cards.css";

const Card = ({ title, description, buttonText }) => {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>
      <button>{buttonText}</button>
    </div>
  );
};

export default Card;
