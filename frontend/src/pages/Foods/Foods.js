import { useEffect, useState } from "react";
import { Button, Container, Typography } from "@mui/material";
import API from "../../services/api";
import FoodTable from "../../components/FoodTable/FoodTable";
import AddFoodDialog from "../../components/AddFoodDialog/AddFoodDialog";

function Foods() {
  const [foods, setFoods] = useState([]);
  const [open, setOpen] = useState(false);

  const loadFoods = async () => {
    const res = await API.get("/foods");
    setFoods(res.data);
  };

  useEffect(() => {
    loadFoods();
  }, []);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Food Management
      </Typography>

      <Button
        variant="contained"
        sx={{ mb: 2 }}
        onClick={() => setOpen(true)}
      >
        Add Food
      </Button>

      <FoodTable foods={foods} />

      <AddFoodDialog
        open={open}
        setOpen={setOpen}
        refreshFoods={loadFoods}
      />
    </Container>
  );
}

export default Foods;