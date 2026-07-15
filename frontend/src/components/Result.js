import React from "react";

function Result({ result }) {
  if (!result) return null;

  return (
    <div>
      <h2>Optimization Result</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Food</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          {result.foods.map((food) => (
            <tr key={food.name}>
              <td>{food.name}</td>
              <td>{food.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Total Calories : {result.totalCalories}</h3>
      <h3>Total Protein : {result.totalProtein}</h3>
      <h3>Total Fat : {result.totalFat}</h3>
      <h3>Total Cost : ₹{result.totalCost}</h3>
    </div>
  );
}

export default Result;