import React, { useState } from "react";

function NutritionForm({ onOptimize }) {
  const [minCalories, setMinCalories] = useState("");
  const [minProtein, setMinProtein] = useState("");
  const [maxFat, setMaxFat] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();

    onOptimize({
      minCalories,
      minProtein,
      maxFat,
    });
  };

  return (
    <form onSubmit={submitHandler}>
      <input
        type="number"
        placeholder="Minimum Calories"
        value={minCalories}
        onChange={(e) => setMinCalories(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Minimum Protein"
        value={minProtein}
        onChange={(e) => setMinProtein(e.target.value)}
      />

      <br />
      <br />

      <input
        type="number"
        placeholder="Maximum Fat"
        value={maxFat}
        onChange={(e) => setMaxFat(e.target.value)}
      />

      <br />
      <br />

      <button type="submit">Optimize Diet</button>
    </form>
  );
}

export default NutritionForm;