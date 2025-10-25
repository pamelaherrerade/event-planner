// Imports
import express from "express"
import cors from "cors"

const app = express();
app.use(cors());
app.use(express.json());
app.get("/",(req, res) =>{
    res.send("Hello from your event planner!");
});

app.listen(5000, () =>{
    console.log("App is running on http://localhost:5000");
});