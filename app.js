const express=require("express")
const mongoose=require("mongoose")
const cors=require("cors")

const app=express()
app.use(cors())
app.use(express.json())
app.get("/test",(request,response)=>{
    response.send("hello")
})
app.get("/view-all",(request,response)=>{
    response.send("woww")
})


app.listen(3000, ()=>{
    console.log("server started")
})