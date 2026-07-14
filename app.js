const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")

const app=express()
app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://archana:archana@ac-58g5bmi-shard-00-00.5ys18b0.mongodb.net:27017,ac-58g5bmi-shard-00-01.5ys18b0.mongodb.net:27017,ac-58g5bmi-shard-00-02.5ys18b0.mongodb.net:27017/coursedb?ssl=true&replicaSet=atlas-cngkhq-shard-0&authSource=admin&appName=Cluster0").then(

    ()=>{
        console.log("mongodb connected")
    }
).catch(
    (error)=>{
        console.log(error)


    }
)


const Course=mongoose.model("Courses",new mongoose.Schema(
   {
title:String,
duration:String,
trainer_name:String,
starting_date:String,
ending_date:String


   } 
))
app.get("/test",(request,response)=>{
    response.send("hello")
  
})
app.get("/view-course",async(request,response)=>{

    const Courses=await Course.find()
    response.json(Courses)
})

app.post("/add-course", async(request,response)=>{

     await Course.create(request.body)
    response.json({"status":"succes"})
})

app.listen(3000, ()=>{
    console.log("server started")
})