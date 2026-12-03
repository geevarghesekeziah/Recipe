import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchRecipes = createAsyncThunk(
  "recipes/fetchRecipes",
  async () => {
    const response = await axios.get("https://dummyjson.com/recipes");
    return response.data.recipes;
  }
);

const recipeSlice = createSlice({

  name: "recipes",

  initialState: {
    recipes: [],
    loading: false,
    error: ""
  },

  reducers: {
    addRecipe: (state, action) => {
      state.recipes.unshift(action.payload);
    },

    deleteRecipe: (state, action) => {
      state.recipes = state.recipes.filter(
        (recipe) => recipe.id !== action.payload
      );
    },

    updateRecipe: (state, action) => {
      const index = state.recipes.findIndex(
        (recipe) => recipe.id === action.payload.id
      );

      if (index !== -1) {
        state.recipes[index] = action.payload;
      }
    }

  },

  extraReducers: (builder) => {builder
  .addCase(fetchRecipes.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchRecipes.fulfilled, (state, action) => {
        state.loading = false;
        state.recipes = action.payload;
      })
      .addCase(fetchRecipes.rejected, (state) => {
        state.loading = false;
        state.error = "Failed to fetch recipes";
      });

  }

});

export const { addRecipe,deleteRecipe,updateRecipe
} = recipeSlice.actions;


export default recipeSlice.reducer;