import React from "react";
import { Link } from "react-router-dom";

const RecipeCard = ({ recipe, onDelete }) => {
  return (
    <div className="card h-100 shadow-sm">

      <img
        src={recipe.image}
        className="card-img-top"
        alt={recipe.name}
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body">

        <h5 className="card-title">{recipe.name}</h5>

        <p className="text-muted">
          Cuisine: {recipe.cuisine}
        </p>

        <h6>Instructions:</h6>

        <ol>
          {recipe.instructions?.map((step, index) => (
            <li key={index}>{step}</li>
          ))}
        </ol>

        <Link
          to={`/edit/${recipe.id}`}
          className="btn btn-secondary btn-sm me-2"
        >
          Update
        </Link>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(recipe.id)}
        >
          Delete
        </button>

      </div>
    </div>
  );
};

export default RecipeCard;