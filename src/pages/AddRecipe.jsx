import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addRecipe } from "../Redux/recipeSlice";
import { useNavigate } from "react-router-dom";

const AddRecipe = () => {

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [image, setImage] = useState("");
  const [instructions, setInstructions] = useState("");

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

  const handleSubmit = (e) => {
    e.preventDefault();

    const newRecipe = {
      id: Date.now(),
      name: name,
      cuisine: cuisine,
      image: image,
      instructions: instructions.split("\n").filter(step => step.trim() !== "")
    };

    dispatch(addRecipe(newRecipe));

    alert("Recipe added successfully");

    navigate("/");
  };

  return (
    <div className="container mt-5">

      <h2 className="mb-4">Add Recipe</h2>

      <form onSubmit={handleSubmit}>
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
        <div className="mb-3">
          <label className="form-label">Upload Image</label>

          <input
            type="file"
            className="form-control"
            accept="image/*"
            onChange={handleImage}
            required
          />
        </div>

        {image && (
          <img src={image} alt="Preview" width="150" className="mb-3" />
        )}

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

        <div className="mb-3">
          <label className="form-label">Instructions</label>

          <textarea
            className="form-control"
            rows="5"
            placeholder="Enter each instruction on a new line"
            value={instructions}
            onChange={(e) => setInstructions(e.target.value)}
            required
          />
        </div>
         <button type="submit" className="btn btn-primary">Add Recipe</button>
</form>
</div>
  );
};

export default AddRecipe;