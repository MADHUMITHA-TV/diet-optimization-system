import { useState } from "react";

import {
  Container,
  Typography,
  TextField,
  Button,
  Grid
} from "@mui/material";


import API from "../../services/api";

import ResultTable from "../../components/ResultTable/ResultTable";

import DashboardCard from "../../components/DashboardCard/DashboardCard";


function Dashboard(){


const [requirements,setRequirements]=useState({

calories:"",
protein:"",
fat:""

});


const [result,setResult]=useState(null);



const handleChange=(e)=>{

setRequirements({

...requirements,

[e.target.name]:e.target.value

});

};



const optimizeDiet=async()=>{


const foods=await API.get("/foods");


const response=await API.post("/optimize",{

foods:foods.data,


requirements:{

calories:Number(requirements.calories),

protein:Number(requirements.protein),

fat:Number(requirements.fat)

}


});


setResult(response.data);


};



return(

<Container sx={{mt:4}}>


<Typography variant="h4">

🥗 Diet Optimization System

</Typography>



<TextField

label="Minimum Calories"

name="calories"

type="number"

fullWidth

margin="normal"

onChange={handleChange}

/>



<TextField

label="Minimum Protein"

name="protein"

type="number"

fullWidth

margin="normal"

onChange={handleChange}

/>



<TextField

label="Maximum Fat"

name="fat"

type="number"

fullWidth

margin="normal"

onChange={handleChange}

/>



<Button

variant="contained"

onClick={optimizeDiet}

>

Optimize Diet

</Button>




{

result &&

<>


<Grid container spacing={2} sx={{mt:4}}>


<Grid item xs={12} md={3}>

<DashboardCard

title="Calories"

value={result.totalCalories}

/>

</Grid>



<Grid item xs={12} md={3}>

<DashboardCard

title="Protein"

value={`${result.totalProtein} g`}

/>

</Grid>



<Grid item xs={12} md={3}>

<DashboardCard

title="Fat"

value={`${result.totalFat} g`}

/>

</Grid>



<Grid item xs={12} md={3}>

<DashboardCard

title="Cost"

value={`₹${result.totalCost}`}

/>

</Grid>



</Grid>



<ResultTable foods={result.foods}/>



</>


}


</Container>


);


}


export default Dashboard;