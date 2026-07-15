import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  TableContainer,
} from "@mui/material";


function ResultTable({ foods }) {

  return (

    <TableContainer component={Paper} sx={{mt:3}}>

      <Table>

        <TableHead>

          <TableRow>

            <TableCell>Food</TableCell>

            <TableCell>Quantity</TableCell>

          </TableRow>

        </TableHead>


        <TableBody>

          {
            foods.map((food)=>(
              
              <TableRow key={food.name}>

                <TableCell>
                  {food.name}
                </TableCell>


                <TableCell>
                  {food.quantity}
                </TableCell>

              </TableRow>

            ))
          }

        </TableBody>


      </Table>


    </TableContainer>

  );

}


export default ResultTable;