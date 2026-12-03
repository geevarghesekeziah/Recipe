import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";

import {
  updateRecipe,
  fetchRecipes
} from "../Redux/recipeSlice";

const UpdateRecipe = () => {

  const { id } = useParams();

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const recipes = useSelector(
    (state) => state.recipeReducer.recipes
  );

  const loading = useSelector(
    (state) => state.recipeReducer.loading
  );

  const recipe = recipes.find(
    (item) => item.id === Number(id)
  );

  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [image, setImage] = useState("");
  const [instructions, setInstructions] = useState("");

  // Fetch recipes
  useEffect(() => {
    if (!recipe && !loading) {
      dispatch(fetchRecipes());
    }
  }, [dispatch, recipe, loading]);

  // Display existing details
  useEffect(() => {
    if (recipe) {
      setName(recipe.name);
      setCuisine(recipe.cuisine);
      setImage(recipe.image);
      setInstructions(
        (recipe.instructions || []).join("\n")
      );
    }
  }, [recipe]);

  // Upload image
  const handleImage = (e) => {
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();

      reader.onloadend = () => {
        setImage(reader.result);
      };

      reader.readAsDataURL(file);
    }
  };

  // Update recipe
  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedRecipe = {
      ...recipe,
      name: name,
      cuisine: cuisine,
      image: image,
      instructions: instructions.split("\n").filter(step => step.trim() !== "")
    };

    dispatch(updateRecipe(updatedRecipe));

    alert("Recipe updated successfully");

    navigate("/");
  };

  if (!recipe) {
    return <div className="container mt-4">Loading recipe...</div>;
  }

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Update Recipe</h2>

      <form onSubmit={handleSubmit}>

        {/* Name */}
        <div className="mb-3">
          <label className="form-label">Recipe Name</label>

          <input
            type="text"
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        {/* Image */}
        <div className="mb-3">
          <label className="form-label">Upload Image</label>

          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImage}
          />
        </div>

        {image && (
          <img src={image} alt="Preview" width="150" className="mb-3" />
        )}

        {/* Cuisine */}
        <div className="mb-3">
          <label className="form-label">Cuisine</label>

          <input
            type="text"
            className="form-control"
            value={cuisine}
            onChange={(e) => setCuisine(e.target.value)}
            required
          />
        </div>

        {/* Instructions */}
        <div className="mb-3">
          <label className="form-label">Instructions</label>

          <textarea
            className="form-control"
            rows="5"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Update Recipe
        </button>

      </form>

    </div>
  );
};

export default UpdateRecipe;