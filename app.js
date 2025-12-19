import express from "express"
import cors from "cors"

const app = express() 

app.use(cors())
app.use(express.json())




app.get("/hello", greet)

app.post("/sum", sum)


function greet(req, res){
    res.json({"message": "Good Afternoon"})
}

function sum(req, res){
    // console.log(req.body)
    let num1 = +req.query.num1
    let num2 = +req.query.num2
    let sum = num1 + num2

    res.json({"sum": sum})
}

























app.listen(5001, ()=>{
    console.log("Backend Server is Running")
})


// xyz.com/hello