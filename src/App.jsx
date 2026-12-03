import React from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import AddRecipe from "./pages/AddRecipe";
import UpdateRecipe from "./pages/UpdateRecipe";

const App = () => {
  return (
    <Routes>
<Route path="/" element={<Home />} />
<Route path="/add" element={<AddRecipe />} />
<Route path="/edit/:id" element={<UpdateRecipe />} />
</Routes>
  );
};

export default App;