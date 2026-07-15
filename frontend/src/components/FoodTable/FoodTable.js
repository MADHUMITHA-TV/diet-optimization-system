import {
  Table,
  TableHead,
  TableBody,
  TableRow,
  TableCell,
  Button,
} from "@mui/material";

function FoodTable({ foods }) {
  return (
    <Table>
      <TableHead>
        <TableRow>
          <TableCell>Name</TableCell>
          <TableCell>Category</TableCell>
          <TableCell>Calories</TableCell>
          <TableCell>Protein</TableCell>
          <TableCell>Fat</TableCell>
          <TableCell>Cost</TableCell>
          <TableCell>Action</TableCell>
        </TableRow>
      </TableHead>

      <TableBody>
        {foods.map((food) => (
          <TableRow key={food.id}>
            <TableCell>{food.name}</TableCell>
            <TableCell>{food.category}</TableCell>
            <TableCell>{food.calories}</TableCell>
            <TableCell>{food.protein}</TableCell>
            <TableCell>{food.fat}</TableCell>
            <TableCell>₹{food.cost}</TableCell>
            <TableCell>
              <Button color="error">
                Delete
              </Button>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default FoodTable;