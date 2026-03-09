import express from 'express'
import {createTodo, deleteTodo, getTodos, updateTodo} from '../controller/todoController.js'
const route = express.Router()

// base
route.get("/",(req,res)=>{
    res.status(200).json({message:"Server Running"})
})



// add todo
route.post("/api/todo",createTodo)

// get all todo
route.get("/api/todo",getTodos)

// update todo
route.put("/api/todo/:id",updateTodo)

// delete todo
route.delete("/api/todo/:id",deleteTodo)




export default route