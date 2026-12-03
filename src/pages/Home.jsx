import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchRecipes, deleteRecipe } from "../Redux/recipeSlice";
import RecipeCard from "../components/RecipeCard";
import { Link } from "react-router-dom";

const Home = () => {

  const dispatch = useDispatch();

  const { recipes, loading, error } = useSelector(
    (state) => state.recipeReducer
  );

  const [search, setSearch] = useState("");

useEffect(() => {
  if (recipes.length === 0) {
    dispatch(fetchRecipes());
  }
}, [dispatch, recipes.length]);
  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDelete = (id) => {
    dispatch(deleteRecipe(id));
  };

  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">Recipe Management</h2>

      <div className="d-flex justify-content-between mb-4">

        <input
          type="text"
          className="form-control w-50"
          placeholder="Search recipes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <Link to="/add" className="btn btn-success">
          + Add Recipe
        </Link>

      </div>

      {loading && <h5 className="text-center">Loading recipes...</h5>}

      {error && <p className="text-danger text-center">{error}</p>}

      <div className="row">

        {filteredRecipes.map((recipe) => (

          <div className="col-md-4 col-sm-6 mb-4" key={recipe.id}>

            <RecipeCard
              recipe={recipe}
              onDelete={handleDelete}
            />

          </div>

        ))}

      </div>

      {!loading && filteredRecipes.length === 0 && (
        <h5 className="text-center">No recipes found</h5>
      )}
</div>
  );
};

export default Home;