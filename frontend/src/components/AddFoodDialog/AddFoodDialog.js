import { useState } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from "@mui/material";

import API from "../../services/api";

function AddFoodDialog({ open, setOpen, refreshFoods }) {
  const initialState = {
    name: "",
    category: "",
    calories: "",
    protein: "",
    fat: "",
    cost: "",
  };

  const [food, setFood] = useState(initialState);

  const handleChange = (e) => {
    setFood({
      ...food,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {
      await API.post("/foods", {
        ...food,
        calories: Number(food.calories),
        protein: Number(food.protein),
        fat: Number(food.fat),
        cost: Number(food.cost),
      });

      refreshFoods();
      setFood(initialState);
      setOpen(false);
    } catch (err) {
      console.error(err);
      alert("Failed to add food.");
    }
  };

  return (
    <Dialog open={open} onClose={() => setOpen(false)} fullWidth>
      <DialogTitle>Add Food</DialogTitle>

      <DialogContent>
        <TextField
          margin="dense"
          label="Food Name"
          name="name"
          value={food.name}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          margin="dense"
          label="Category"
          name="category"
          value={food.category}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          margin="dense"
          label="Calories"
          name="calories"
          type="number"
          value={food.calories}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          margin="dense"
          label="Protein"
          name="protein"
          type="number"
          value={food.protein}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          margin="dense"
          label="Fat"
          name="fat"
          type="number"
          value={food.fat}
          onChange={handleChange}
          fullWidth
        />

        <TextField
          margin="dense"
          label="Cost"
          name="cost"
          type="number"
          value={food.cost}
          onChange={handleChange}
          fullWidth
        />
      </DialogContent>

      <DialogActions>
        <Button onClick={() => setOpen(false)}>Cancel</Button>

        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
}

export default AddFoodDialog;